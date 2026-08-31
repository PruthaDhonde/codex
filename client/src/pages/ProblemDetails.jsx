import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Editor from '@monaco-editor/react'

function ProblemDetails() {
  const { id } = useParams()

  const [problem, setProblem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [selectedLanguage, setSelectedLanguage] =
    useState('javascript')

  const [codes, setCodes] = useState({
    javascript: '',
    cpp: '',
    python: '',
  })

  const [output, setOutput] = useState('')
  const [isRunning, setIsRunning] = useState(false)

  // ==================================================
  // STARTER CODE FOR ALL PROBLEMS
  // ==================================================

  const getStarterCode = (language, problemData) => {
    if (!problemData) return ''

    const title = problemData.title

    // ------------------------------------------------
    // TWO SUM
    // ------------------------------------------------

    if (title === 'Two Sum') {
      if (language === 'javascript') {
        return `function twoSum(nums, target) {
  // Write your solution here

}`
      }

      if (language === 'cpp') {
        return `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Write your solution here

    }
};`
      }

      if (language === 'python') {
        return `def twoSum(nums, target):
    # Write your solution here
    pass`
      }
    }

    // ------------------------------------------------
    // VALID PARENTHESES
    // ------------------------------------------------

    if (title === 'Valid Parentheses') {
      if (language === 'javascript') {
        return `function isValid(s) {
  // Write your solution here

}`
      }

      if (language === 'cpp') {
        return `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    bool isValid(string s) {
        // Write your solution here

    }
};`
      }

      if (language === 'python') {
        return `def isValid(s):
    # Write your solution here
    pass`
      }
    }

    // ------------------------------------------------
    // 3SUM
    // ------------------------------------------------

    if (title === '3Sum') {
      if (language === 'javascript') {
        return `function threeSum(nums) {
  // Write your solution here

}`
      }

      if (language === 'cpp') {
        return `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        // Write your solution here

    }
};`
      }

      if (language === 'python') {
        return `def threeSum(nums):
    # Write your solution here
    pass`
      }
    }

    // ------------------------------------------------
    // LONGEST SUBSTRING WITHOUT REPEATING CHARACTERS
    // ------------------------------------------------

    if (
      title ===
      'Longest Substring Without Repeating Characters'
    ) {
      if (language === 'javascript') {
        return `function lengthOfLongestSubstring(s) {
  // Write your solution here

}`
      }

      if (language === 'cpp') {
        return `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        // Write your solution here

    }
};`
      }

      if (language === 'python') {
        return `def lengthOfLongestSubstring(s):
    # Write your solution here
    pass`
      }
    }

    // ------------------------------------------------
    // CONTAINER WITH MOST WATER
    // ------------------------------------------------

    if (title === 'Container With Most Water') {
      if (language === 'javascript') {
        return `function maxArea(height) {
  // Write your solution here

}`
      }

      if (language === 'cpp') {
        return `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int maxArea(vector<int>& height) {
        // Write your solution here

    }
};`
      }

      if (language === 'python') {
        return `def maxArea(height):
    # Write your solution here
    pass`
      }
    }

    // ------------------------------------------------
    // MEDIAN OF TWO SORTED ARRAYS
    // ------------------------------------------------

    if (title === 'Median of Two Sorted Arrays') {
      if (language === 'javascript') {
        return `function findMedianSortedArrays(nums1, nums2) {
  // Write your solution here

}`
      }

      if (language === 'cpp') {
        return `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    double findMedianSortedArrays(
        vector<int>& nums1,
        vector<int>& nums2
    ) {
        // Write your solution here

    }
};`
      }

      if (language === 'python') {
        return `def findMedianSortedArrays(nums1, nums2):
    # Write your solution here
    pass`
      }
    }

    // ------------------------------------------------
    // TRAPPING RAIN WATER
    // ------------------------------------------------

    if (title === 'Trapping Rain Water') {
      if (language === 'javascript') {
        return `function trap(height) {
  // Write your solution here

}`
      }

      if (language === 'cpp') {
        return `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int trap(vector<int>& height) {
        // Write your solution here

    }
};`
      }

      if (language === 'python') {
        return `def trap(height):
    # Write your solution here
    pass`
      }
    }

    // ------------------------------------------------
    // FALLBACK
    // ------------------------------------------------

    if (language === 'javascript') {
      return `function solution() {
  // Write your solution here

}`
    }

    if (language === 'cpp') {
      return `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    // Write your solution here

};`
    }

    if (language === 'python') {
      return `def solution():
    # Write your solution here
    pass`
    }

    return ''
  }

  // ==================================================
  // FETCH PROBLEM FROM DATABASE
  // ==================================================

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          `http://localhost:5000/api/problems/${id}`
        )

        if (!response.ok) {
          throw new Error('Problem not found')
        }

        const data = await response.json()

        setProblem(data)

        // Load previously saved code
        const savedCodes = localStorage.getItem(
          `codex-problem-${id}-codes`
        )

        if (savedCodes) {
          try {
            const parsedCodes = JSON.parse(savedCodes)

            setCodes({
              javascript:
                parsedCodes.javascript ||
                getStarterCode('javascript', data),

              cpp:
                parsedCodes.cpp ||
                getStarterCode('cpp', data),

              python:
                parsedCodes.python ||
                getStarterCode('python', data),
            })
          } catch {
            setCodes({
              javascript:
                getStarterCode('javascript', data),

              cpp:
                getStarterCode('cpp', data),

              python:
                getStarterCode('python', data),
            })
          }
        } else {
          setCodes({
            javascript:
              getStarterCode('javascript', data),

            cpp:
              getStarterCode('cpp', data),

            python:
              getStarterCode('python', data),
          })
        }
      } catch (err) {
        console.error(err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProblem()
  }, [id])

  // ==================================================
  // SAVE CODE
  // ==================================================

  useEffect(() => {
    if (!problem) return

    localStorage.setItem(
      `codex-problem-${id}-codes`,
      JSON.stringify(codes)
    )
  }, [codes, id, problem])

  // ==================================================
  // LANGUAGE CHANGE
  // ==================================================

  const handleLanguageChange = (language) => {
    setSelectedLanguage(language)
    setOutput('')
  }

  // ==================================================
  // CODE CHANGE
  // ==================================================

  const handleCodeChange = (value) => {
    setCodes((previous) => ({
      ...previous,
      [selectedLanguage]: value || '',
    }))
  }

  // ==================================================
  // RUN CODE
  // ==================================================

  const handleRunCode = async () => {
    const userCode = codes[selectedLanguage]

    if (!userCode.trim()) {
      setOutput(
        `Please write some ${
          selectedLanguage === 'cpp'
            ? 'C++'
            : selectedLanguage === 'python'
              ? 'Python'
              : 'JavaScript'
        } code first.`
      )

      return
    }

    setIsRunning(true)
    setOutput('Running...')

    try {
      const response = await fetch(
        'http://localhost:5000/api/run',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            language: selectedLanguage,
            code: userCode,
            problemId: id,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.output ||
            'Failed to execute code.'
        )
      }

      setOutput(
        data.output ||
          'Code executed successfully.'
      )
    } catch (err) {
      console.error('Execution error:', err)

      setOutput(
        `Error: ${
          err.message ||
          'Unable to execute code.'
        }`
      )
    } finally {
      setIsRunning(false)
    }
  }

const handleSubmitCode = async () => {
  const userCode = codes[selectedLanguage]

  if (!userCode.trim()) {
    setOutput(
      `Please write some ${
        selectedLanguage === 'cpp'
          ? 'C++'
          : selectedLanguage === 'python'
            ? 'Python'
            : 'JavaScript'
      } code first.`
    )

    return
  }

  setIsRunning(true)
  setOutput('Submitting...')

  try {
    const response = await fetch(
      'http://localhost:5000/api/submit',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          language: selectedLanguage,
          code: userCode,
          problemId: id,
        }),
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(
        data.error ||
          'Failed to submit code.'
      )
    }

    let resultText = `${data.status}\n\n`
    resultText += `${data.passed}/${data.total} test cases passed.\n\n`

    if (data.results) {
      data.results.forEach((test) => {
        resultText += `${test.status === 'Passed' ? '✅' : '❌'} ${test.name}\n`
      })
    }

    setOutput(resultText)
  } catch (err) {
    console.error('Submission error:', err)

    setOutput(
      `Error: ${
        err.message ||
        'Unable to submit code.'
      }`
    )
  } finally {
    setIsRunning(false)
  }
}

  // ==================================================
  // CLEAR OUTPUT
  // ==================================================

  const handleClearOutput = () => {
    setOutput('')
  }

  // ==================================================
  // LOADING
  // ==================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <p className="text-slate-400">
          Loading problem...
        </p>
      </div>
    )
  }

  // ==================================================
  // ERROR
  // ==================================================

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">
            {error}
          </p>

          <Link
            to="/problems"
            className="text-cyan-400 hover:text-cyan-300"
          >
            ← Back to Problems
          </Link>
        </div>
      </div>
    )
  }

  // ==================================================
  // MAIN PAGE
  // ==================================================

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* HEADER */}

      <header className="border-b border-slate-800">

        <div className="mx-auto max-w-7xl px-6 py-8">

          <Link
            to="/problems"
            className="text-sm text-slate-400 hover:text-cyan-400"
          >
            ← Back to Problems
          </Link>

          <div className="mt-6 flex items-center gap-4">

            <h1 className="text-4xl font-bold">
              {problem.title}
            </h1>

            <span
              className={`rounded-full px-3 py-1 text-sm font-medium ${
                problem.difficulty === 'Easy'
                  ? 'bg-emerald-500/10 text-emerald-400'
                  : problem.difficulty === 'Medium'
                    ? 'bg-yellow-500/10 text-yellow-400'
                    : 'bg-red-500/10 text-red-400'
              }`}
            >
              {problem.difficulty}
            </span>

          </div>

        </div>

      </header>

      {/* MAIN */}

      <main className="mx-auto max-w-7xl px-6 py-10">

        {/* PROBLEM */}

        <section>

          <h2 className="mb-4 text-xl font-semibold">
            Problem
          </h2>

          <p className="max-w-5xl leading-8 text-slate-300">
            {problem.description}
          </p>

        </section>

        {/* EXAMPLE */}

        <section className="mt-10">

          <h2 className="mb-4 text-xl font-semibold">
            Example
          </h2>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">

            <pre className="whitespace-pre-wrap text-sm text-slate-300">
              {problem.example_input}
            </pre>

            <div className="my-4 border-t border-slate-800" />

            <pre className="whitespace-pre-wrap text-sm text-cyan-400">
              {problem.example_output}
            </pre>

          </div>

        </section>

        {/* CONSTRAINTS */}

        <section className="mt-10">

          <h2 className="mb-4 text-xl font-semibold">
            Constraints
          </h2>

          <pre className="whitespace-pre-wrap leading-7 text-slate-400">
            {problem.constraints}
          </pre>

        </section>

        {/* TOPICS */}

        <section className="mt-10">

          <h2 className="mb-4 text-xl font-semibold">
            Topics
          </h2>

          <div className="flex flex-wrap gap-2">

            {problem.topics?.map((topic) => (
              <span
                key={topic}
                className="rounded-md bg-slate-800 px-3 py-1.5 text-sm text-slate-300"
              >
                {topic}
              </span>
            ))}

          </div>

        </section>

        {/* CODE */}

        <section className="mt-12">

          <div className="mb-4 flex items-center justify-between">

            <h2 className="text-xl font-semibold">
              Code
            </h2>

            <select
              value={selectedLanguage}
              onChange={(e) =>
                handleLanguageChange(
                  e.target.value
                )
              }
              className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-white outline-none focus:border-cyan-500"
            >

              <option value="javascript">
                JavaScript
              </option>

              <option value="cpp">
                C++
              </option>

              <option value="python">
                Python
              </option>

            </select>

          </div>

          {/* MONACO EDITOR */}

          <div className="overflow-hidden rounded-xl border border-slate-800">

            <Editor
              height="500px"
              language={selectedLanguage}
              theme="vs-dark"
              value={codes[selectedLanguage]}
              onChange={handleCodeChange}
              options={{
                minimap: {
                  enabled: false,
                },

                fontSize: 15,

                padding: {
                  top: 16,
                },

                scrollBeyondLastLine: false,

                automaticLayout: true,

                tabSize: 2,

                wordWrap: 'on',
              }}
            />

          </div>

          {/* BUTTONS */}

          <div className="mt-4 flex items-center gap-3">

            <button
              onClick={handleRunCode}
              disabled={isRunning}
              className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
                isRunning
                  ? 'cursor-not-allowed bg-slate-700 text-slate-400'
                  : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
              }`}
            >
              {isRunning
                ? 'Running...'
                : '▶ Run Code'}
            </button>

            <button
  onClick={handleSubmitCode}
  disabled={isRunning}
  className="rounded-lg px-5 py-2.5 bg-green-500 text-slate-950 hover:bg-green-400 disabled:cursor-not-allowed disabled:bg-slate-700"
>
  🚀 Submit Code
</button>

            <button
              onClick={handleClearOutput}
              className="rounded-lg border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              Clear Output
            </button>

          </div>

          {/* OUTPUT */}

          <div className="mt-6">

            <div className="mb-3 flex items-center justify-between">

              <h2 className="text-xl font-semibold">
                Output
              </h2>

              <span className="text-xs text-slate-500">
                {selectedLanguage === 'javascript'
                  ? 'JavaScript'
                  : selectedLanguage === 'cpp'
                    ? 'C++'
                    : 'Python'}
              </span>

            </div>

            <div className="min-h-[180px] overflow-auto rounded-xl border border-slate-800 bg-slate-900">

              {output ? (
                <pre
                  className={`whitespace-pre-wrap p-5 font-mono text-sm ${
                    output.startsWith('Error:')
                      ? 'text-red-400'
                      : 'text-emerald-400'
                  }`}
                >
                  {output}
                </pre>
              ) : (
                <div className="flex min-h-[180px] items-center justify-center text-sm text-slate-600">
                  Run your code to see the output here.
                </div>
              )}

            </div>

          </div>

        </section>

      </main>

    </div>
  )
}

export default ProblemDetails