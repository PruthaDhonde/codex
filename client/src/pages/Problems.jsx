import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Problems() {
  const navigate = useNavigate()

  const [problems, setProblems] = useState([])
  const [search, setSearch] = useState('')
  const [difficulty, setDifficulty] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Add Problem modal
  const [showAddProblem, setShowAddProblem] = useState(false)

  // New problem form
  const [newProblem, setNewProblem] = useState({
    title: '',
    category: 'Arrays',
    difficulty: 'Easy',
    description: '',
    topics: '',
    examples: '',
    constraints: '',
    starterCode: '',
  })

  // ==================================================
  // FETCH ALL PROBLEMS
  // ==================================================

  const fetchProblems = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        'http://localhost:5000/api/problems'
      )

      if (!response.ok) {
        throw new Error('Failed to fetch problems')
      }

      const data = await response.json()

      console.log('Problems loaded:', data)

      setProblems(data)
    } catch (error) {
      console.error('Error fetching problems:', error)
      setError('Unable to load problems.')
    } finally {
      setLoading(false)
    }
  }

  // Load problems when page opens
  useEffect(() => {
    fetchProblems()
  }, [])

  // ==================================================
  // SEARCH + FILTER
  // ==================================================

  const filteredProblems = problems.filter((problem) => {
    const matchesSearch = problem.title
      ?.toLowerCase()
      .includes(search.toLowerCase())

    const matchesDifficulty =
      difficulty === 'All' ||
      (difficulty === 'Solved'
        ? problem.solved
        : problem.difficulty === difficulty)

    return matchesSearch && matchesDifficulty
  })

  // ==================================================
  // HANDLE FORM CHANGES
  // ==================================================

  const handleInputChange = (e) => {
    const { name, value } = e.target

    setNewProblem((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  // ==================================================
  // ADD NEW PROBLEM
  // ==================================================

  const handleAddProblem = async (e) => {
    e.preventDefault()

    // Validate title
    if (!newProblem.title.trim()) {
      alert('Please enter a problem title.')
      return
    }

    // Validate description
    if (!newProblem.description.trim()) {
      alert('Please enter a problem description.')
      return
    }

    try {
      const response = await fetch(
        'http://localhost:5000/api/problems',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            title: newProblem.title.trim(),
            category: newProblem.category,
            difficulty: newProblem.difficulty,
            description: newProblem.description.trim(),
            topics: newProblem.topics,
            examples: newProblem.examples,
            constraints: newProblem.constraints,
            starterCode: newProblem.starterCode,
          }),
        }
      )

      const data = await response.json()

      console.log('POST response:', data)

      // If backend returned an error
      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            'Failed to create problem'
        )
      }

      // Add newly created problem directly to the table
      if (data.problem) {
        setProblems((previousProblems) => [
          ...previousProblems,
          data.problem,
        ])
      } else {
        // Safety fallback
        await fetchProblems()
      }

      alert('Problem added successfully!')

      // Close modal
      setShowAddProblem(false)

      // Reset form
      setNewProblem({
        title: '',
        category: 'Arrays',
        difficulty: 'Easy',
        description: '',
        topics: '',
        examples: '',
        constraints: '',
        starterCode: '',
      })
    } catch (error) {
      console.error('Error adding problem:', error)

      alert(
        `Failed to add problem: ${error.message}`
      )
    }
  }

  // ==================================================
  // RESET FORM
  // ==================================================

  const resetProblemForm = () => {
    setNewProblem({
      title: '',
      category: 'Arrays',
      difficulty: 'Easy',
      description: '',
      topics: '',
      examples: '',
      constraints: '',
      starterCode: '',
    })
  }

  // ==================================================
  // OPEN ADD PROBLEM MODAL
  // ==================================================

  const openAddProblem = () => {
    resetProblemForm()
    setShowAddProblem(true)
  }

  // ==================================================
  // CLOSE ADD PROBLEM MODAL
  // ==================================================

  const closeAddProblem = () => {
    setShowAddProblem(false)
    resetProblemForm()
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* ==================================================
          NAVBAR
      ================================================== */}

      <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur">

        <div className="mx-auto flex max-w-7xl items-center px-6 py-4">

          {/* CODEX LOGO */}

          <button
            onClick={() => navigate('/')}
            className="text-xl font-bold tracking-wide text-cyan-400 transition hover:text-cyan-300"
          >
            CODEX
          </button>

          {/* NAVIGATION */}

          <div className="ml-16 flex items-center gap-8">

            {/* PROBLEMS - ACTIVE */}

            <button
              onClick={() => navigate('/problems')}
              className="relative py-2 text-sm font-medium text-cyan-400"
            >
              Problems

              <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-cyan-400" />
            </button>

            {/* CONTESTS */}

            <button
              onClick={() => navigate('/contests')}
              className="py-2 text-sm font-medium text-slate-400 transition hover:text-cyan-400"
            >
              Contests
            </button>

            {/* LEADERBOARD */}

            <button
              onClick={() => navigate('/leaderboard')}
              className="py-2 text-sm font-medium text-slate-400 transition hover:text-cyan-400"
            >
              Leaderboard
            </button>

            {/* DISCUSS */}

            <button
              onClick={() => navigate('/discuss')}
              className="py-2 text-sm font-medium text-slate-400 transition hover:text-cyan-400"
            >
              Discuss
            </button>

          </div>

        </div>

      </nav>

      {/* ==================================================
          HEADER
      ================================================== */}

      <section className="border-b border-slate-800">

        <div className="mx-auto max-w-7xl px-6 py-12">

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

            <div>

              <p className="text-sm font-medium tracking-wide text-cyan-400">
                PRACTICE
              </p>

              <h1 className="mt-2 text-4xl font-bold">
                Coding Problems
              </h1>

              <p className="mt-3 max-w-2xl text-slate-400">
                Sharpen your programming skills with carefully
                designed problems across different topics and
                difficulty levels.
              </p>

            </div>

            {/* ADD PROBLEM BUTTON */}

            <button
              onClick={openAddProblem}
              className="flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:bg-cyan-400"
            >
              <span className="text-xl leading-none">
                +
              </span>

              Add Problem
            </button>

          </div>

        </div>

      </section>

      {/* ==================================================
          MAIN
      ================================================== */}

      <main className="mx-auto max-w-7xl px-6 py-8">

        {/* SEARCH */}

        <div className="mb-6">

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search problems..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900 px-5 py-3.5 text-white outline-none placeholder:text-slate-500 focus:border-cyan-500"
          />

        </div>

        {/* ==================================================
            FILTERS
        ================================================== */}

        <div className="mb-8 flex flex-wrap gap-3">

          {[
            'All',
            'Easy',
            'Medium',
            'Hard',
            'Solved',
          ].map((filter) => (

            <button
              key={filter}
              onClick={() => setDifficulty(filter)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                difficulty === filter
                  ? 'bg-cyan-500 text-slate-950'
                  : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-500/50'
              }`}
            >
              {filter}
            </button>

          ))}

        </div>

        {/* ==================================================
            LOADING
        ================================================== */}

        {loading && (

          <div className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-12 text-center text-slate-400">
            Loading problems...
          </div>

        )}

        {/* ==================================================
            ERROR
        ================================================== */}

        {!loading && error && (

          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-6 py-12 text-center text-red-400">
            {error}
          </div>

        )}

        {/* ==================================================
            PROBLEMS TABLE
        ================================================== */}

        {!loading && !error && (

          <div className="overflow-hidden rounded-2xl border border-slate-800">

            {/* TABLE HEADER */}

            <div className="grid grid-cols-12 border-b border-slate-800 bg-slate-900/70 px-6 py-4 text-sm font-medium text-slate-400">

              <div className="col-span-1">
                #
              </div>

              <div className="col-span-5">
                Problem
              </div>

              <div className="col-span-2">
                Difficulty
              </div>

              <div className="col-span-3">
                Topics
              </div>

              <div className="col-span-1 text-right">
                Status
              </div>

            </div>

            {/* PROBLEM ROWS */}

            {filteredProblems.map((problem) => (

              <div
                key={problem.id}
                className="grid grid-cols-12 items-center border-b border-slate-800 bg-slate-950 px-6 py-5 transition hover:bg-slate-900"
              >

                {/* NUMBER */}

                <div className="col-span-1 text-sm text-slate-500">
                  {problem.id}
                </div>

                {/* PROBLEM */}

                <div className="col-span-5">

                  <button
                    onClick={() =>
                      navigate(`/problems/${problem.id}`)
                    }
                    className="text-left text-sm font-medium text-slate-300 transition hover:text-cyan-400"
                  >
                    {problem.title}
                  </button>

                </div>

                {/* DIFFICULTY */}

                <div className="col-span-2">

                  <span
                    className={`text-sm font-medium ${
                      problem.difficulty === 'Easy'
                        ? 'text-emerald-400'
                        : problem.difficulty === 'Medium'
                          ? 'text-yellow-400'
                          : 'text-red-400'
                    }`}
                  >
                    {problem.difficulty}
                  </span>

                </div>

                {/* TOPICS */}

                <div className="col-span-3 flex flex-wrap gap-2">

                  {Array.isArray(problem.topics) &&
                    problem.topics.map((topic) => (

                      <span
                        key={topic}
                        className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-400"
                      >
                        {topic}
                      </span>

                    ))}

                </div>

                {/* STATUS */}

                <div className="col-span-1 text-right">

                  {problem.solved ? (

                    <span className="text-emerald-400">
                      ✓
                    </span>

                  ) : (

                    <span className="text-slate-600">
                      ○
                    </span>

                  )}

                </div>

              </div>

            ))}

            {/* NO RESULTS */}

            {filteredProblems.length === 0 && (

              <div className="px-6 py-12 text-center text-slate-500">
                No problems found.
              </div>

            )}

          </div>

        )}

      </main>

      {/* ==================================================
          ADD PROBLEM MODAL
      ================================================== */}

      {showAddProblem && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8 backdrop-blur-sm"
          onClick={closeAddProblem}
        >

          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl shadow-cyan-500/10"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-5">

              <div>

                <p className="text-sm font-medium text-cyan-400">
                  CODEX ADMIN
                </p>

                <h2 className="mt-1 text-2xl font-bold">
                  Add New Problem
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Create a new coding challenge by category.
                </p>

              </div>

              {/* CLOSE BUTTON */}

              <button
                type="button"
                onClick={closeAddProblem}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-950 text-xl text-slate-400 transition hover:border-cyan-500 hover:text-cyan-400"
              >
                ×
              </button>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleAddProblem}
              className="space-y-6 px-6 py-6"
            >

              {/* TITLE */}

              <div>

                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Problem Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={newProblem.title}
                  onChange={handleInputChange}
                  placeholder="Example: Reverse a Linked List"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-cyan-500"
                />

              </div>

              {/* CATEGORY + DIFFICULTY */}

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* CATEGORY */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Category
                  </label>

                  <select
                    name="category"
                    value={newProblem.category}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-500"
                  >

                    <option value="Arrays">
                      Arrays
                    </option>

                    <option value="Strings">
                      Strings
                    </option>

                    <option value="Linked List">
                      Linked List
                    </option>

                    <option value="Stack">
                      Stack
                    </option>

                    <option value="Queue">
                      Queue
                    </option>

                    <option value="Hashing">
                      Hashing
                    </option>

                    <option value="Binary Search">
                      Binary Search
                    </option>

                    <option value="Trees">
                      Trees
                    </option>

                    <option value="Graphs">
                      Graphs
                    </option>

                    <option value="Dynamic Programming">
                      Dynamic Programming
                    </option>

                    <option value="Greedy">
                      Greedy
                    </option>

                    <option value="Recursion">
                      Recursion
                    </option>

                    <option value="Backtracking">
                      Backtracking
                    </option>

                  </select>

                </div>

                {/* DIFFICULTY */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Difficulty
                  </label>

                  <select
                    name="difficulty"
                    value={newProblem.difficulty}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-500"
                  >

                    <option value="Easy">
                      Easy
                    </option>

                    <option value="Medium">
                      Medium
                    </option>

                    <option value="Hard">
                      Hard
                    </option>

                  </select>

                </div>

              </div>

              {/* DESCRIPTION */}

              <div>

                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Problem Description
                </label>

                <textarea
                  name="description"
                  value={newProblem.description}
                  onChange={handleInputChange}
                  rows="5"
                  placeholder="Describe the problem clearly..."
                  className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-cyan-500"
                />

              </div>

              {/* TOPICS */}

              <div>

                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Topics
                </label>

                <input
                  type="text"
                  name="topics"
                  value={newProblem.topics}
                  onChange={handleInputChange}
                  placeholder="Example: Array, Hash Map, Two Pointer"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-cyan-500"
                />

                <p className="mt-2 text-xs text-slate-500">
                  Separate multiple topics using commas.
                </p>

              </div>

              {/* EXAMPLES */}

              <div>

                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Examples
                </label>

                <textarea
                  name="examples"
                  value={newProblem.examples}
                  onChange={handleInputChange}
                  rows="5"
                  placeholder={`Example 1:
Input: nums = [2,7,11,15], target = 9
Output: [0,1]`}
                  className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 font-mono text-sm text-white outline-none placeholder:text-slate-600 focus:border-cyan-500"
                />

              </div>

              {/* CONSTRAINTS */}

              <div>

                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Constraints
                </label>

                <textarea
                  name="constraints"
                  value={newProblem.constraints}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder={`Example:
• 2 ≤ nums.length ≤ 10⁴
• -10⁹ ≤ nums[i] ≤ 10⁹`}
                  className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 font-mono text-sm text-white outline-none placeholder:text-slate-600 focus:border-cyan-500"
                />

              </div>

              {/* STARTER CODE */}

              <div>

                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Starter Code
                </label>

                <textarea
                  name="starterCode"
                  value={newProblem.starterCode}
                  onChange={handleInputChange}
                  rows="8"
                  placeholder={`function solution() {
  // Write your solution here
}`}
                  className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 font-mono text-sm text-cyan-300 outline-none placeholder:text-slate-600 focus:border-cyan-500"
                />

              </div>

              {/* BUTTONS */}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-800 pt-6 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeAddProblem}
                  className="rounded-xl border border-slate-700 bg-slate-950 px-6 py-3 font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:bg-cyan-400"
                >
                  Create Problem →
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  )
}

export default Problems