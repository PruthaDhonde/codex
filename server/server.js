const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const express = require('express')
const cors = require('cors')
const { Pool } = require('pg')
const { spawn } = require('child_process')
const fs = require('fs')
const path = require('path')
const os = require('os')
const crypto = require('crypto')

require('dotenv').config()

const app = express()

app.use(express.json())
app.use(cors())
app.use(express.json({ limit: '1mb' }))

// ==================================================
// POSTGRESQL
// ==================================================

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
})

pool
  .connect()
  .then((client) => {
    console.log('✅ PostgreSQL connected successfully')
    client.release()
  })
  .catch((error) => {
    console.error(
      '❌ PostgreSQL connection failed:',
      error.message
    )
  })

// ==================================================
// SUBMISSIONS TABLE
// ==================================================
// Tracks which user solved which problem, so the
// leaderboard can compute real per-user stats.
// user_id is VARCHAR so this works whether your
// users.id column is an integer or a UUID.

pool
  .query(
    `
    CREATE TABLE IF NOT EXISTS submissions (
      id SERIAL PRIMARY KEY,
      user_id VARCHAR NOT NULL,
      problem_id VARCHAR NOT NULL,
      points INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMP DEFAULT NOW(),
      UNIQUE (user_id, problem_id)
    )
    `
  )
  .catch((error) => {
    console.error(
      '❌ Failed to create submissions table:',
      error.message
    )
  })

// ==================================================
// CONTEST PROBLEM POINTS
// ==================================================
// Matches the points shown in ContestArena.jsx's
// hardcoded `problems` array on the frontend.

const CONTEST_PROBLEM_POINTS = {
  '1': 100,
  '2': 100,
  '3': 200,
  '4': 200,
  '5': 300,
}

// ==================================================
// BASIC ROUTES
// ==================================================

app.get('/', (req, res) => {
  res.json({
    message: 'Codex API is running 🚀',
  })
})

// ==================================================
// GET ALL CONTESTS
// ==================================================

app.get('/api/contests', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM contests ORDER BY start_time ASC'
    )

    res.json(result.rows)

  } catch (error) {
    console.error('Error fetching contests:', error)

    res.status(500).json({
      message: 'Failed to fetch contests',
    })
  }
})

// ==================================================
// GET ONE CONTEST
// ==================================================

app.get('/api/contests/:id', async (req, res) => {
  try {
    const { id } = req.params

    const result = await pool.query(
      'SELECT * FROM contests WHERE id = $1',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Contest not found',
      })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error('Error fetching contest:', error)

    res.status(500).json({
      message: 'Failed to fetch contest',
    })
  }
})

// ==================================================
// GET ALL PROBLEMS
// ==================================================

app.get('/api/problems', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM problems ORDER BY id ASC'
    )

    res.json(result.rows)
  } catch (error) {
    console.error('Error fetching problems:', error)

    res.status(500).json({
      message: 'Failed to fetch problems',
    })
  }
})

// ==================================================
// GET ONE PROBLEM
// ==================================================

app.get('/api/problems/:id', async (req, res) => {
  try {
    const { id } = req.params

    const result = await pool.query(
      'SELECT * FROM problems WHERE id = $1',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Problem not found',
      })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error('Error fetching problem:', error)

    res.status(500).json({
      message: 'Failed to fetch problem',
    })
  }
})

// ==================================================
// ADD NEW PROBLEM
// ==================================================

app.post('/api/problems', async (req, res) => {
  try {
    const {
      title,
      category,
      difficulty,
      description,
      topics,
      examples,
      constraints,
      starterCode,
    } = req.body

    if (!title || !description || !difficulty) {
      return res.status(400).json({
        error: 'Title, description and difficulty are required.',
      })
    }

    const topicsArray = Array.isArray(topics)
      ? topics
      : topics
          ? topics
              .split(',')
              .map((topic) => topic.trim())
              .filter(Boolean)
          : []

    let exampleInput = ''
    let exampleOutput = ''

    if (examples) {
      const inputMatch = examples.match(
        /Input:\s*(.*?)(?=\s*Output:|$)/is
      )

      const outputMatch = examples.match(
        /Output:\s*(.*)$/is
      )

      if (inputMatch) {
        exampleInput = inputMatch[1].trim()
      }

      if (outputMatch) {
        exampleOutput = outputMatch[1].trim()
      }
    }

    const result = await pool.query(
      `
      INSERT INTO problems (
        title,
        description,
        difficulty,
        example_input,
        example_output,
        constraints,
        topics,
        solved,
        category
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
      `,
      [
        title.trim(),
        description.trim(),
        difficulty,
        exampleInput,
        exampleOutput,
        constraints || '',
        JSON.stringify(topicsArray),
        false,
        category || 'General',
      ]
    )

    res.status(201).json({
      message: 'Problem created successfully.',
      problem: result.rows[0],
    })

  } catch (error) {
    console.error('Error creating problem:', error)

    res.status(500).json({
      error: 'Failed to create problem.',
    })
  }
})

// ==================================================
// GET LEADERBOARD
// ==================================================
// Computes real per-user stats from the `submissions`
// table: how many problems each user solved and how
// many points they earned. Rating is a simple derived
// score (1000 base + 2x points) — tweak the formula
// however you like later.

app.get('/api/leaderboard', async (req, res) => {
  try {
    const result = await pool.query(
      `
      SELECT
        u.id,
        u.name,
        u.email,
        COALESCE(COUNT(s.id), 0) AS solved,
        COALESCE(SUM(s.points), 0) AS points
      FROM users u
      LEFT JOIN submissions s
        ON s.user_id = u.id::text
      GROUP BY u.id, u.name, u.email
      ORDER BY points DESC, solved DESC, u.id ASC
      `
    )

    const leaderboard = result.rows.map((user, index) => {
      const points = Number(user.points)

      return {
        id: user.id,
        rank: index + 1,
        name: user.name,
        username: '@' + user.email.split('@')[0],
        solved: Number(user.solved),
        points,
        rating: 1000 + points * 2,
      }
    })

    res.json(leaderboard)
  } catch (error) {
    console.error('Error fetching leaderboard:', error)

    res.status(500).json({
      message: 'Failed to fetch leaderboard',
    })
  }
})

// ==================================================
// TEST CASES
// ==================================================

function getTestCases(problemId) {
  const id = String(problemId)

  // --------------------------------------------------
  // TWO SUM
  // --------------------------------------------------

  if (id === '1') {
    return [
      {
        name: 'Example 1',
        javascript: `
const result = twoSum([2,7,11,15], 9)
console.log(JSON.stringify(result))
`,
        python: `
result = twoSum([2,7,11,15], 9)
print(result)
`,
        cpp: `
int main() {
    vector<int> nums = {2,7,11,15};
    int target = 9;

    Solution solution;
    vector<int> result = solution.twoSum(nums, target);

    for (int x : result) {
        cout << x << " ";
    }

    return 0;
}
`,
        expected: '[0,1]',
      },

      {
        name: 'Test 2',
        javascript: `
const result = twoSum([3,2,4], 6)
console.log(JSON.stringify(result))
`,
        python: `
result = twoSum([3,2,4], 6)
print(result)
`,
        cpp: `
int main() {
    vector<int> nums = {3,2,4};
    int target = 6;

    Solution solution;
    vector<int> result = solution.twoSum(nums, target);

    for (int x : result) {
        cout << x << " ";
    }

    return 0;
}
`,
        expected: '[1,2]',
      },

      {
        name: 'Test 3',
        javascript: `
const result = twoSum([3,3], 6)
console.log(JSON.stringify(result))
`,
        python: `
result = twoSum([3,3], 6)
print(result)
`,
        cpp: `
int main() {
    vector<int> nums = {3,3};
    int target = 6;

    Solution solution;
    vector<int> result = solution.twoSum(nums, target);

    for (int x : result) {
        cout << x << " ";
    }

    return 0;
}
`,
        expected: '[0,1]',
      },
    ]
  }

  // --------------------------------------------------
  // REVERSE A LINKED LIST
  // --------------------------------------------------

  if (id === '2') {
    const listHelpers = `
class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

function buildList(arr) {
  const dummy = new ListNode(0)
  let current = dummy
  for (const val of arr) {
    current.next = new ListNode(val)
    current = current.next
  }
  return dummy.next
}

function listToArray(node) {
  const result = []
  while (node !== null) {
    result.push(node.val)
    node = node.next
  }
  return result
}
`

    return [
      {
        name: 'Example 1',
        javascript: `
${listHelpers}
const head = buildList([1,2,3,4,5])
const result = reverseList(head)
console.log(JSON.stringify(listToArray(result)))
`,
        python: `
result = reverseList([1,2,3,4,5])
print(result)
`,
        cpp: `
int main() {
    return 0;
}
`,
        expected: '[5,4,3,2,1]',
      },

      {
        name: 'Test 2',
        javascript: `
${listHelpers}
const head = buildList([1,2])
const result = reverseList(head)
console.log(JSON.stringify(listToArray(result)))
`,
        python: `
result = reverseList([1,2])
print(result)
`,
        cpp: `
int main() {
    return 0;
}
`,
        expected: '[2,1]',
      },

      {
        name: 'Test 3',
        javascript: `
${listHelpers}
const head = buildList([])
const result = reverseList(head)
console.log(JSON.stringify(listToArray(result)))
`,
        python: `
result = reverseList([])
print(result)
`,
        cpp: `
int main() {
    return 0;
}
`,
        expected: '[]',
      },
    ]
  }

  // --------------------------------------------------
  // LONGEST SUBSTRING WITHOUT REPEATING CHARACTERS
  // --------------------------------------------------

  if (id === '3') {
    return [
      {
        name: 'Example 1',
        javascript: `
console.log(lengthOfLongestSubstring("abcabcbb"))
`,
        python: `
print(lengthOfLongestSubstring("abcabcbb"))
`,
        cpp: `
int main() {
    return 0;
}
`,
        expected: '3',
      },

      {
        name: 'Test 2',
        javascript: `
console.log(lengthOfLongestSubstring("bbbbb"))
`,
        python: `
print(lengthOfLongestSubstring("bbbbb"))
`,
        cpp: `
int main() {
    return 0;
}
`,
        expected: '1',
      },

      {
        name: 'Test 3',
        javascript: `
console.log(lengthOfLongestSubstring("pwwkew"))
`,
        python: `
print(lengthOfLongestSubstring("pwwkew"))
`,
        cpp: `
int main() {
    return 0;
}
`,
        expected: '3',
      },
    ]
  }

  // --------------------------------------------------
  // BINARY TREE LEVEL ORDER TRAVERSAL
  // --------------------------------------------------

  if (id === '4') {
    const treeHelpers = `
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function buildTree(arr) {
  if (arr.length === 0 || arr[0] === null) {
    return null
  }

  const root = new TreeNode(arr[0])
  const queue = [root]
  let i = 1

  while (i < arr.length) {
    const node = queue.shift()

    if (arr[i] !== undefined && arr[i] !== null) {
      node.left = new TreeNode(arr[i])
      queue.push(node.left)
    }
    i++

    if (i < arr.length && arr[i] !== undefined && arr[i] !== null) {
      node.right = new TreeNode(arr[i])
      queue.push(node.right)
    }
    i++
  }

  return root
}
`

    return [
      {
        name: 'Example 1',
        javascript: `
${treeHelpers}
const root = buildTree([3,9,20,null,null,15,7])
const result = levelOrder(root)
console.log(JSON.stringify(result))
`,
        python: `
result = levelOrder([3,9,20,None,None,15,7])
print(result)
`,
        cpp: `
int main() {
    return 0;
}
`,
        expected: '[[3],[9,20],[15,7]]',
      },

      {
        name: 'Test 2',
        javascript: `
${treeHelpers}
const root = buildTree([1])
const result = levelOrder(root)
console.log(JSON.stringify(result))
`,
        python: `
result = levelOrder([1])
print(result)
`,
        cpp: `
int main() {
    return 0;
}
`,
        expected: '[[1]]',
      },

      {
        name: 'Test 3',
        javascript: `
${treeHelpers}
const root = buildTree([])
const result = levelOrder(root)
console.log(JSON.stringify(result))
`,
        python: `
result = levelOrder([])
print(result)
`,
        cpp: `
int main() {
    return 0;
}
`,
        expected: '[]',
      },
    ]
  }

  // --------------------------------------------------
  // MINIMUM PATH SUM
  // --------------------------------------------------

  if (id === '5') {
    return [
      {
        name: 'Example 1',
        javascript: `
console.log(minPathSum([[1,3,1],[1,5,1],[4,2,1]]))
`,
        python: `
print(minPathSum([[1,3,1],[1,5,1],[4,2,1]]))
`,
        cpp: `
int main() {
    return 0;
}
`,
        expected: '7',
      },

      {
        name: 'Test 2',
        javascript: `
console.log(minPathSum([[1,2,3],[4,5,6]]))
`,
        python: `
print(minPathSum([[1,2,3],[4,5,6]]))
`,
        cpp: `
int main() {
    return 0;
}
`,
        expected: '12',
      },
    ]
  }

  // --------------------------------------------------
  // MEDIAN OF TWO SORTED ARRAYS
  // --------------------------------------------------

  if (id === '6') {
    return [
      {
        name: 'Example 1',
        javascript: `
console.log(
  findMedianSortedArrays([1,3], [2])
)
`,
        python: `
print(
    findMedianSortedArrays([1,3], [2])
)
`,
        cpp: `
int main() {
    vector<int> nums1 = {1,3};
    vector<int> nums2 = {2};

    Solution solution;

    cout << solution.findMedianSortedArrays(
        nums1,
        nums2
    );

    return 0;
}
`,
        expected: '2',
      },

      {
        name: 'Test 2',
        javascript: `
console.log(
  findMedianSortedArrays([1,2], [3,4])
)
`,
        python: `
print(
    findMedianSortedArrays([1,2], [3,4])
)
`,
        cpp: `
int main() {
    vector<int> nums1 = {1,2};
    vector<int> nums2 = {3,4};

    Solution solution;

    cout << solution.findMedianSortedArrays(
        nums1,
        nums2
    );

    return 0;
}
`,
        expected: '2.5',
      },
    ]
  }

  // --------------------------------------------------
  // TRAPPING RAIN WATER
  // --------------------------------------------------

  if (id === '7') {
    return [
      {
        name: 'Example 1',
        javascript: `
console.log(
  trap([0,1,0,2,1,0,1,3,2,1,2,1])
)
`,
        python: `
print(
  trap([0,1,0,2,1,0,1,3,2,1,2,1])
)
`,
        cpp: `
int main() {
    vector<int> height = {
        0,1,0,2,1,0,1,3,2,1,2,1
    };

    Solution solution;

    cout << solution.trap(height);

    return 0;
}
`,
        expected: '6',
      },

      {
        name: 'Test 2',
        javascript: `
console.log(
  trap([4,2,0,3,2,5])
)
`,
        python: `
print(
  trap([4,2,0,3,2,5])
)
`,
        cpp: `
int main() {
    vector<int> height = {4,2,0,3,2,5};

    Solution solution;

    cout << solution.trap(height);

    return 0;
}
`,
        expected: '9',
      },
    ]
  }

  // --------------------------------------------------
  // PALINDROME NUMBER
  // --------------------------------------------------

  if (id === '8') {
    return [
      {
        name: 'Example 1',
        javascript: `
console.log(isPalindrome(121))
`,
        python: `
print(isPalindrome(121))
`,
        cpp: `
int main() {
    Solution solution;
    cout << (solution.isPalindrome(121) ? "true" : "false");
    return 0;
}
`,
        expected: 'true',
      },

      {
        name: 'Test 2',
        javascript: `
console.log(isPalindrome(-121))
`,
        python: `
print(isPalindrome(-121))
`,
        cpp: `
int main() {
    Solution solution;
    cout << (solution.isPalindrome(-121) ? "true" : "false");
    return 0;
}
`,
        expected: 'false',
      },

      {
        name: 'Test 3',
        javascript: `
console.log(isPalindrome(10))
`,
        python: `
print(isPalindrome(10))
`,
        cpp: `
int main() {
    Solution solution;
    cout << (solution.isPalindrome(10) ? "true" : "false");
    return 0;
}
`,
        expected: 'false',
      },
    ]
  }

  // --------------------------------------------------
  // REVERSE INTEGER
  // --------------------------------------------------

  if (id === '9') {
    return [
      {
        name: 'Example 1',
        javascript: `
console.log(reverse(123))
`,
        python: `
print(reverse(123))
`,
        cpp: `
int main() {
    Solution solution;
    cout << solution.reverse(123);
    return 0;
}
`,
        expected: '321',
      },

      {
        name: 'Test 2',
        javascript: `
console.log(reverse(-123))
`,
        python: `
print(reverse(-123))
`,
        cpp: `
int main() {
    Solution solution;
    cout << solution.reverse(-123);
    return 0;
}
`,
        expected: '-321',
      },

      {
        name: 'Test 3',
        javascript: `
console.log(reverse(120))
`,
        python: `
print(reverse(120))
`,
        cpp: `
int main() {
    Solution solution;
    cout << solution.reverse(120);
    return 0;
}
`,
        expected: '21',
      },
    ]
  }

  // --------------------------------------------------
  // LONGEST PALINDROMIC SUBSTRING
  // --------------------------------------------------

  if (id === '10') {
    return [
      {
        name: 'Example 1',
        javascript: `
console.log(longestPalindrome("babad"))
`,
        python: `
print(longestPalindrome("babad"))
`,
        cpp: `
int main() {
    Solution solution;
    cout << solution.longestPalindrome("babad");
    return 0;
}
`,
        expected: 'bab',
      },

      {
        name: 'Test 2',
        javascript: `
console.log(longestPalindrome("cbbd"))
`,
        python: `
print(longestPalindrome("cbbd"))
`,
        cpp: `
int main() {
    Solution solution;
    cout << solution.longestPalindrome("cbbd");
    return 0;
}
`,
        expected: 'bb',
      },
    ]
  }

  return []
}

// ==================================================
// PROCESS RUNNER
// ==================================================

function runProcess(
  command,
  args,
  cwd,
  timeoutMs = 5000
) {
  return new Promise((resolve) => {
    const child = spawn(
      command,
      args,
      {
        cwd,
        shell: false,
      }
    )

    let stdout = ''
    let stderr = ''
    let timedOut = false

    const timer = setTimeout(() => {
      timedOut = true

      try {
        child.kill()
      } catch (error) {}
    }, timeoutMs)

    child.stdout.on(
      'data',
      (data) => {
        stdout += data.toString()
      }
    )

    child.stderr.on(
      'data',
      (data) => {
        stderr += data.toString()
      }
    )

    child.on(
      'error',
      (error) => {
        clearTimeout(timer)

        resolve({
          success: false,
          stdout,
          stderr:
            stderr ||
            error.message,
          timedOut,
        })
      }
    )

    child.on(
      'close',
      (exitCode) => {
        clearTimeout(timer)

        resolve({
          success:
            exitCode === 0 &&
            !timedOut,
          stdout,
          stderr,
          timedOut,
        })
      }
    )
  })
}

// ==================================================
// NORMAL RUN CODE
// ==================================================

app.post('/api/run', async (req, res) => {
  const {
    language,
    code,
    problemId,
  } = req.body

  if (!language || !code || !problemId) {
    return res.status(400).json({
      error:
        'Language, code and problemId are required.',
    })
  }

  const tests = getTestCases(problemId)

  if (tests.length === 0) {
    return res.status(400).json({
      error:
        'No test cases found for this problem.',
    })
  }

  const test = tests[0]

  const result = await executeCode(
    language,
    code,
    test,
    false
  )

  res.json(result)
})

// ==================================================
// SUBMIT CODE
// ==================================================

app.post('/api/submit', async (req, res) => {
  const {
    language,
    code,
    problemId,
    userId,
  } = req.body

  if (!language || !code || !problemId) {
    return res.status(400).json({
      error:
        'Language, code and problemId are required.',
    })
  }

  try {
    const tests = getTestCases(problemId)

    if (tests.length === 0) {
      return res.status(400).json({
        error:
          'No test cases found for this problem.',
      })
    }

    const results = []

    // ==================================================
    // RUN ALL TEST CASES
    // ==================================================

    for (const test of tests) {
      const result = await executeCode(
        language,
        code,
        test,
        true
      )

      // ------------------------------
      // TIME LIMIT EXCEEDED
      // ------------------------------

      if (result.timedOut) {
        results.push({
          name: test.name,
          status: 'Time Limit Exceeded',
        })

        return res.json({
          status:
            'Time Limit Exceeded',
          passed:
            results.length - 1,
          total: tests.length,
          results,
        })
      }

      // ------------------------------
      // RUNTIME / COMPILATION ERROR
      // ------------------------------

      if (!result.success) {
        results.push({
          name: test.name,
          status:
            language === 'cpp'
              ? 'Compilation / Runtime Error'
              : 'Runtime Error',
          output: result.output,
        })

        return res.json({
          status:
            language === 'cpp'
              ? 'Compilation / Runtime Error'
              : 'Runtime Error',
          passed:
            results.length - 1,
          total: tests.length,
          results,
        })
      }

      // ------------------------------
      // COMPARE OUTPUT
      // ------------------------------

      const actual =
        normalizeOutput(
          result.output
        )

      const expected =
        normalizeOutput(
          test.expected
        )

      const passed =
        compareOutputs(
          actual,
          expected
        )

      results.push({
        name: test.name,
        status: passed
          ? 'Passed'
          : 'Failed',
        expected,
        actual,
      })

      // ------------------------------
      // WRONG ANSWER
      // ------------------------------

      if (!passed) {
        return res.json({
          status: 'Wrong Answer',
          passed:
            results.filter(
              (item) =>
                item.status === 'Passed'
            ).length,
          total: tests.length,
          results,
        })
      }
    }

    // ==================================================
    // ALL TEST CASES PASSED
    // ==================================================

    await pool.query(
      `
      UPDATE problems
      SET solved = true
      WHERE id = $1
      `,
      [problemId]
    )

    console.log(
      `Problem ${problemId} marked as solved.`
    )

    // ==================================================
    // RECORD THIS SOLVE FOR THE LEADERBOARD
    // ==================================================
    // ON CONFLICT DO NOTHING so re-submitting an
    // already-solved problem doesn't double-count points.

    if (userId) {
      const points =
        CONTEST_PROBLEM_POINTS[String(problemId)] || 0

      try {
        await pool.query(
          `
          INSERT INTO submissions (user_id, problem_id, points)
          VALUES ($1, $2, $3)
          ON CONFLICT (user_id, problem_id) DO NOTHING
          `,
          [String(userId), String(problemId), points]
        )
      } catch (submissionError) {
        console.error(
          'Error recording submission for leaderboard:',
          submissionError.message
        )
      }
    } else {
      console.warn(
        'No userId provided with submission — this solve will not appear on the leaderboard.'
      )
    }

    // ==================================================
    // RETURN ACCEPTED
    // ==================================================

    return res.json({
      status: 'Accepted',
      passed: tests.length,
      total: tests.length,
      results,
      solved: true,
    })

  } catch (error) {
    console.error(
      'Error submitting solution:',
      error
    )

    return res.status(500).json({
      error:
        'Failed to submit solution.',
    })
  }
})

// ==================================================
// EXECUTE ONE TEST
// ==================================================

async function executeCode(
  language,
  code,
  test,
  includeOutput
) {
  const tempDirectory =
    fs.mkdtempSync(
      path.join(
        os.tmpdir(),
        'codex-'
      )
    )

  const fileName =
    crypto.randomUUID()

  try {
    // ==============================================
    // JAVASCRIPT
    // ==============================================

    if (language === 'javascript') {
      const sourceFile =
        path.join(
          tempDirectory,
          `${fileName}.js`
        )

      fs.writeFileSync(
        sourceFile,
        `${code}\n${test.javascript}`,
        'utf8'
      )

      const result =
        await runProcess(
          'node',
          [sourceFile],
          tempDirectory
        )

      cleanupDirectory(
        tempDirectory
      )

      return {
        success:
          result.success,
        timedOut:
          result.timedOut,
        output:
          result.stdout ||
          result.stderr ||
          '',
      }
    }

    // ==============================================
    // PYTHON
    // ==============================================

    if (language === 'python') {
      const sourceFile =
        path.join(
          tempDirectory,
          `${fileName}.py`
        )

      fs.writeFileSync(
        sourceFile,
        `${code}\n${test.python}`,
        'utf8'
      )

      const result =
        await runProcess(
          'python',
          [sourceFile],
          tempDirectory
        )

      cleanupDirectory(
        tempDirectory
      )

      return {
        success:
          result.success,
        timedOut:
          result.timedOut,
        output:
          result.stdout ||
          result.stderr ||
          '',
      }
    }

    // ==============================================
    // C++
    // ==============================================

    if (language === 'cpp') {
      const sourceFile =
        path.join(
          tempDirectory,
          `${fileName}.cpp`
        )

      const executableFile =
        path.join(
          tempDirectory,
          `${fileName}.exe`
        )

      fs.writeFileSync(
        sourceFile,
        `
#include <bits/stdc++.h>
using namespace std;

${code}

${test.cpp}
`,
        'utf8'
      )

      const compileResult =
        await runProcess(
          'g++',
          [
            sourceFile,
            '-std=c++17',
            '-O2',
            '-o',
            executableFile,
          ],
          tempDirectory,
          10000
        )

      if (
        !compileResult.success
      ) {
        cleanupDirectory(
          tempDirectory
        )

        return {
          success: false,
          timedOut:
            compileResult.timedOut,
          output:
            compileResult.stderr ||
            compileResult.stdout ||
            'Compilation failed.',
        }
      }

      const runResult =
        await runProcess(
          executableFile,
          [],
          tempDirectory
        )

      cleanupDirectory(
        tempDirectory
      )

      return {
        success:
          runResult.success,
        timedOut:
          runResult.timedOut,
        output:
          runResult.stdout ||
          runResult.stderr ||
          '',
      }
    }

    cleanupDirectory(
      tempDirectory
    )

    return {
      success: false,
      timedOut: false,
      output:
        'Unsupported language.',
    }

  } catch (error) {
    cleanupDirectory(
      tempDirectory
    )

    return {
      success: false,
      timedOut: false,
      output:
        error.message,
    }
  }
}

// ==================================================
// OUTPUT COMPARISON
// ==================================================

function normalizeOutput(
  output
) {
  return String(
    output || ''
  )
    .trim()
    .replace(
      /\r\n/g,
      '\n'
    )
    .replace(
      /\s+/g,
      ' '
    )
}

function compareOutputs(
  actual,
  expected
) {
  return actual === expected
}

// ==================================================
// CLEANUP
// ==================================================

function cleanupDirectory(
  directory
) {
  try {
    fs.rmSync(
      directory,
      {
        recursive: true,
        force: true,
      }
    )
  } catch (error) {
    console.error(
      'Cleanup error:',
      error.message
    )
  }
}

// ==================================================
// SERVER
// ==================================================

const PORT = 5000

app.listen(
  PORT,
  () => {
    console.log(
      `🚀 Codex server running on http://localhost:${PORT}`
    )
  }
)

// ==================================================
// REGISTER
// ==================================================

app.post(
  '/api/register',
  async (req, res) => {
    try {
      const {
        name,
        email,
        password,
      } = req.body

      if (
        !name ||
        !email ||
        !password
      ) {
        return res.status(400).json({
          error:
            'Name, email and password are required.',
        })
      }

      const existing =
        await pool.query(
          'SELECT id FROM users WHERE email = $1',
          [email]
        )

      if (
        existing.rows.length > 0
      ) {
        return res.status(400).json({
          error:
            'Email already registered.',
        })
      }

      const hashedPassword =
        await bcrypt.hash(
          password,
          10
        )

      const result =
        await pool.query(
          `
          INSERT INTO users (
            name,
            email,
            password
          )
          VALUES ($1, $2, $3)
          RETURNING id, name, email
          `,
          [
            name,
            email,
            hashedPassword,
          ]
        )

      res.status(201).json({
        message:
          'Registration successful',
        user:
          result.rows[0],
      })

    } catch (error) {
      console.error(
        'Registration error:',
        error
      )

      res.status(500).json({
        error:
          'Registration failed',
      })
    }
  }
)

// ==================================================
// LOGIN
// ==================================================

app.post(
  '/api/login',
  async (req, res) => {
    try {
      const {
        email,
        password,
      } = req.body

      const result =
        await pool.query(
          'SELECT * FROM users WHERE email = $1',
          [email]
        )

      if (
        result.rows.length === 0
      ) {
        return res.status(401).json({
          error:
            'Invalid email or password',
        })
      }

      const user =
        result.rows[0]

      const validPassword =
        await bcrypt.compare(
          password,
          user.password
        )

      if (!validPassword) {
        return res.status(401).json({
          error:
            'Invalid email or password',
        })
      }

      res.json({
        message:
          'Login successful',
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      })

    } catch (error) {
      console.error(
        'Login error:',
        error
      )

      res.status(500).json({
        error:
          'Login failed',
      })
    }
  }
)

console.log(
  'Server is ready'
)