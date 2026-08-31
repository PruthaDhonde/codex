import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ContestArena() {
  const { id } = useParams();
  const navigate = useNavigate();

  // ==================================================
// LOGGED-IN USER
// ==================================================

const savedUser = localStorage.getItem("codex_user");

const currentUser = savedUser
  ? JSON.parse(savedUser)
  : null;

const userId = currentUser?.id;
console.log("CURRENT USER:", currentUser);
console.log("USER ID:", userId);

  // ==================================================
  // CONTEST DURATION
  // ==================================================

  const CONTEST_DURATION = 90 * 60;

  // ==================================================
  // PROBLEMS
  // ==================================================

  const problems = [
    {
      id: 1,
      title: "Two Sum",
      difficulty: "Easy",
      points: 100,
      description:
        "Given an array of integers nums and an integer target, return the indices of the two numbers such that they add up to the target.",
      starterCode: `function twoSum(nums, target) {
  // Write your solution here

}`,
    },

    {
      id: 2,
      title: "Reverse a Linked List",
      difficulty: "Easy",
      points: 100,
      description:
        "Given the head of a singly linked list, reverse the linked list and return the reversed list.",
      starterCode: `function reverseList(head) {
  // Write your solution here

}`,
    },

    {
      id: 3,
      title: "Longest Substring Without Repeating Characters",
      difficulty: "Medium",
      points: 200,
      description:
        "Given a string, find the length of the longest substring without repeating characters.",
      starterCode: `function lengthOfLongestSubstring(s) {
  // Write your solution here

}`,
    },

    {
      id: 4,
      title: "Binary Tree Level Order Traversal",
      difficulty: "Medium",
      points: 200,
      description:
        "Given the root of a binary tree, return the level order traversal of its nodes' values.",
      starterCode: `function levelOrder(root) {
  // Write your solution here

}`,
    },

    {
      id: 5,
      title: "Minimum Path Sum",
      difficulty: "Hard",
      points: 300,
      description:
        "Given a grid filled with non-negative numbers, find a path from top-left to bottom-right that minimizes the sum of all numbers along its path.",
      starterCode: `function minPathSum(grid) {
  // Write your solution here

}`,
    },
  ];

  // ==================================================
  // SELECTED PROBLEM
  // ==================================================

  const [selectedProblem, setSelectedProblem] =
    useState(problems[0]);

  // ==================================================
  // CODE STORAGE
  // ==================================================

  const [codes, setCodes] = useState({
    1: problems[0].starterCode,
    2: problems[1].starterCode,
    3: problems[2].starterCode,
    4: problems[3].starterCode,
    5: problems[4].starterCode,
  });

  // ==================================================
  // OUTPUT
  // ==================================================

  const [output, setOutput] = useState("");

  const [isRunning, setIsRunning] = useState(false);

  // ==================================================
  // SUBMITTED PROBLEMS
  // ==================================================

  const [submittedProblems, setSubmittedProblems] =
    useState([]);

  // ==================================================
  // CONTEST SUBMITTED
  // ==================================================

  const [contestSubmitted, setContestSubmitted] =
    useState(false);

  // ==================================================
  // TIMER
  // ==================================================

  const [timeRemaining, setTimeRemaining] =
    useState(CONTEST_DURATION);

  const [contestEnded, setContestEnded] =
    useState(false);

  // ==================================================
  // TIMER LOGIC
  // ==================================================

  useEffect(() => {
    // If contest has already been submitted,
    // don't start another timer.
    if (contestSubmitted) {
      return;
    }

   const storageKey =
  `codex_contest_start_${id}_${userId}`;

let startTime =
  localStorage.getItem(storageKey);

    // Safety fallback:
    // If user directly opens the arena without
    // clicking Start Contest, start the contest now.

    if (!startTime) {
      startTime = Date.now().toString();

      localStorage.setItem(
        storageKey,
        startTime
      );
    }

    const startTimestamp =
      Number(startTime);

    const updateTimer = () => {
      // If contest was manually submitted,
      // stop updating timer.
      if (contestSubmitted) {
        return;
      }

      const elapsedSeconds =
        Math.floor(
          (Date.now() - startTimestamp) / 1000
        );

      const remaining =
        CONTEST_DURATION - elapsedSeconds;

      if (remaining <= 0) {
        setTimeRemaining(0);
        setContestEnded(true);
        setIsRunning(false);
        return;
      }

      setTimeRemaining(remaining);
    };

    updateTimer();

    const timerInterval =
      setInterval(updateTimer, 1000);

    return () => {
      clearInterval(timerInterval);
    };
  }, [id, contestSubmitted]);

  // ==================================================
  // FORMAT TIMER
  // ==================================================

  const formatTime = (seconds) => {
    const hours = Math.floor(
      seconds / 3600
    );

    const minutes = Math.floor(
      (seconds % 3600) / 60
    );

    const secs = seconds % 60;

    if (hours > 0) {
      return `${String(hours).padStart(
        2,
        "0"
      )}:${String(minutes).padStart(
        2,
        "0"
      )}:${String(secs).padStart(
        2,
        "0"
      )}`;
    }

    return `${String(minutes).padStart(
      2,
      "0"
    )}:${String(secs).padStart(
      2,
      "0"
    )}`;
  };

  // ==================================================
  // DIFFICULTY STYLE
  // ==================================================

  const getDifficultyStyle = (
    difficulty
  ) => {
    if (difficulty === "Easy") {
      return "bg-green-500/10 text-green-400";
    }

    if (difficulty === "Medium") {
      return "bg-yellow-500/10 text-yellow-400";
    }

    return "bg-red-500/10 text-red-400";
  };

  // ==================================================
  // CHANGE PROBLEM
  // ==================================================

  const handleProblemChange = (
    problem
  ) => {
    setSelectedProblem(problem);
    setOutput("");
  };

  // ==================================================
  // CHANGE CODE
  // ==================================================

  const handleCodeChange = (
    value
  ) => {
    setCodes((previous) => ({
      ...previous,
      [selectedProblem.id]: value,
    }));
  };

  // ==================================================
  // RUN CODE
  // ==================================================

  const handleRunCode = async () => {
    if (
      contestEnded ||
      contestSubmitted
    ) {
      setOutput(
        "Contest has ended. You can no longer run code."
      );
      return;
    }

    const userCode =
      codes[selectedProblem.id];

    if (
      !userCode ||
      !userCode.trim()
    ) {
      setOutput(
        "Please write some code first."
      );
      return;
    }

    setIsRunning(true);
    setOutput("Running...");

    try {
      const response =
        await fetch(
          "http://localhost:5000/api/run",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              language: "javascript",
              code: userCode,
              problemId:
                selectedProblem.id,
              contestId: id,
              userId: userId,
            }),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.output ||
            "Failed to execute code."
        );
      }

      setOutput(
        data.output ||
          "Code executed successfully."
      );
    } catch (error) {
      console.error(
        "Run Code Error:",
        error
      );

      setOutput(
        `Error:\n\n${
          error.message ||
          "Unable to execute code."
        }`
      );
    } finally {
      setIsRunning(false);
    }
  };

  // ==================================================
  // SUBMIT INDIVIDUAL PROBLEM
  // ==================================================

  const handleSubmitCode = async () => {
    if (
      contestEnded ||
      contestSubmitted
    ) {
      setOutput(
        "Contest has ended. You can no longer submit code."
      );
      return;
    }

    const userCode =
      codes[selectedProblem.id];

    if (
      !userCode ||
      !userCode.trim()
    ) {
      setOutput(
        "Please write some code first."
      );
      return;
    }

    setIsRunning(true);
    setOutput("Submitting...");

    try {
      const response =
        await fetch(
          "http://localhost:5000/api/submit",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              language: "javascript",
              code: userCode,
              problemId:
                selectedProblem.id,
              contestId: id,
              userId: userId,
            }),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Failed to submit code."
        );
      }

      let resultText =
        `${data.status}\n\n`;

      resultText +=
        `${data.passed}/${data.total} test cases passed.\n\n`;

      if (data.results) {
        data.results.forEach(
          (test) => {
            const icon =
              test.status ===
              "Passed"
                ? "✅"
                : "❌";

            resultText +=
              `${icon} ${test.name}\n`;

            if (
              test.status !==
                "Passed" &&
              test.actual
            ) {
              resultText +=
                `   Actual: ${test.actual}\n`;
            }

            if (
              test.status !==
                "Passed" &&
              test.expected
            ) {
              resultText +=
                `   Expected: ${test.expected}\n`;
            }

            resultText += "\n";
          }
        );
      }

      setOutput(resultText);

      // ==================================================
      // MARK THIS PROBLEM AS SUBMITTED
      // ==================================================

      setSubmittedProblems(
        (previous) => {
          if (
            previous.includes(
              selectedProblem.id
            )
          ) {
            return previous;
          }

          return [
            ...previous,
            selectedProblem.id,
          ];
        }
      );
    } catch (error) {
      console.error(
        "Submit Error:",
        error
      );

      setOutput(
        `Error:\n\n${
          error.message ||
          "Unable to submit code."
        }`
      );
    } finally {
      setIsRunning(false);
    }
  };

  // ==================================================
  // SUBMIT ENTIRE CONTEST
  // ==================================================

  const handleSubmitContest = () => {
    if (
      contestEnded ||
      contestSubmitted
    ) {
      return;
    }

    // Make sure all 5 problems are submitted
    if (
      submittedProblems.length !==
      problems.length
    ) {
      setOutput(
        "Please submit all 5 problems before submitting the contest."
      );
      return;
    }

    // Stop contest
    setContestSubmitted(true);
    setContestEnded(true);
    setIsRunning(false);

    // Keep the current remaining time visible.
    // The timer will no longer decrease because
    // contestSubmitted is now true.

    // Save submitted state
    localStorage.setItem(
      `codex_contest_submitted_${id}`,
      "true"
    );

    setOutput("");
  };

  // ==================================================
  // VIEW LEADERBOARD
  // ==================================================

  const handleViewLeaderboard = () => {
    navigate("/leaderboard");
  };

  // ==================================================
  // TIMER DISPLAY STYLE
  // ==================================================

  const timerIsLow =
    timeRemaining <= 5 * 60;

  // ==================================================
  // ALL PROBLEMS COMPLETED?
  // ==================================================

  const allProblemsSubmitted =
    submittedProblems.length ===
    problems.length;

  // ==================================================
  // RETURN UI
  // ==================================================

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* ==================================================
          HEADER
      ================================================== */}

      <header className="border-b border-slate-800 bg-slate-950">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <div>
            <p className="text-sm font-medium text-cyan-400">
              CODEX TECHNICAL CONTEST
            </p>

            <h1 className="mt-1 text-2xl font-bold">
              CODEX Weekly Challenge #1
            </h1>
          </div>

          {/* TIMER */}

          <div
            className={`rounded-xl border px-6 py-3 text-center ${
              contestSubmitted
                ? "border-green-500/50 bg-green-500/10"
                : contestEnded
                ? "border-red-500/50 bg-red-500/10"
                : timerIsLow
                ? "border-yellow-500/50 bg-yellow-500/10"
                : "border-slate-700 bg-slate-900"
            }`}
          >

            <p className="text-xs text-slate-500">

              {contestSubmitted
                ? "Contest Submitted"
                : contestEnded
                ? "Contest Ended"
                : "Time Remaining"}

            </p>

            <p
              className={`mt-1 text-xl font-bold ${
                contestSubmitted
                  ? "text-green-400"
                  : contestEnded
                  ? "text-red-400"
                  : timerIsLow
                  ? "text-yellow-400"
                  : "text-cyan-400"
              }`}
            >
              {formatTime(
                timeRemaining
              )}
            </p>

          </div>

        </div>

      </header>

      {/* ==================================================
          MAIN
      ================================================== */}

      <main className="mx-auto max-w-7xl px-6 py-8">

        {/* ==================================================
            CONTEST SUBMITTED MESSAGE
        ================================================== */}

        {contestSubmitted && (
          <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/10 p-6">

            <h2 className="text-xl font-bold text-green-400">
              🎉 Contest Submitted Successfully!
            </h2>

            <p className="mt-2 text-sm text-slate-300">
              You have successfully completed and
              submitted all 5 problems.
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Check the leaderboard to see your
              final position.
            </p>

            <button
              onClick={
                handleViewLeaderboard
              }
              className="mt-5 rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              🏆 View Leaderboard →
            </button>

          </div>
        )}

        {/* ==================================================
            CONTEST ENDED MESSAGE
        ================================================== */}

        {contestEnded &&
          !contestSubmitted && (
            <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-5">

              <h2 className="text-lg font-bold text-red-400">
                ⏰ Contest Time Has Ended
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Your contest session has ended.
                You can no longer run or submit
                solutions.
              </p>

            </div>
          )}

        {/* ==================================================
            ALL PROBLEMS COMPLETED
        ================================================== */}

        {!contestSubmitted &&
          !contestEnded &&
          allProblemsSubmitted && (
            <div className="mb-6 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-6">

              <h2 className="text-xl font-bold text-cyan-400">
                🎯 All 5 Problems Submitted!
              </h2>

              <p className="mt-2 text-sm text-slate-300">
                You have submitted solutions for
                all 5 problems.
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Click the button below to finish
                your contest.
              </p>

              <button
                onClick={
                  handleSubmitContest
                }
                disabled={isRunning}
                className="mt-5 rounded-lg bg-cyan-500 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                🏁 Submit Contest
              </button>

            </div>
          )}

        {/* BACK BUTTON */}

        {!contestSubmitted && (
          <button
            onClick={() =>
              navigate(`/contest/${id}`)
            }
            className="mb-6 text-cyan-400 transition hover:text-cyan-300"
          >
            ← Back to Contest
          </button>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">

          {/* ==================================================
              PROBLEM LIST
          ================================================== */}

          <aside className="lg:col-span-1">

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">

              <h2 className="mb-4 text-lg font-semibold">
                Problems
              </h2>

              <div className="space-y-3">

                {problems.map(
                  (problem, index) => {

                    const isSubmitted =
                      submittedProblems.includes(
                        problem.id
                      );

                    return (
                      <button
                        key={problem.id}
                        onClick={() =>
                          handleProblemChange(
                            problem
                          )
                        }
                        className={`w-full rounded-lg border p-4 text-left transition ${
                          selectedProblem.id ===
                          problem.id
                            ? "border-cyan-500 bg-cyan-500/10"
                            : "border-slate-800 bg-slate-950 hover:border-slate-600"
                        }`}
                      >

                        <div className="flex items-center justify-between">

                          <span className="flex items-center gap-3">

                            <span
                              className={`flex h-8 w-8 items-center justify-center rounded-md font-semibold ${
                                isSubmitted
                                  ? "bg-green-500 text-slate-950"
                                  : selectedProblem.id ===
                                    problem.id
                                  ? "bg-cyan-500 text-slate-950"
                                  : "bg-slate-800 text-cyan-400"
                              }`}
                            >
                              {isSubmitted
                                ? "✓"
                                : index + 1}
                            </span>

                            <span className="text-sm font-medium">
                              {problem.title}
                            </span>

                          </span>

                        </div>

                        <div className="mt-3 flex items-center justify-between">

                          <span
                            className={`rounded-full px-2 py-1 text-xs font-medium ${getDifficultyStyle(
                              problem.difficulty
                            )}`}
                          >
                            {problem.difficulty}
                          </span>

                          <span className="text-xs text-slate-500">
                            {problem.points} pts
                          </span>

                        </div>

                      </button>
                    );
                  }
                )}

              </div>

            </div>

          </aside>

          {/* ==================================================
              PROBLEM CONTENT
          ================================================== */}

          <section className="lg:col-span-3">

            <div className="rounded-xl border border-slate-800 bg-slate-900">

              {/* PROBLEM HEADER */}

              <div className="border-b border-slate-800 p-6">

                <div className="flex flex-wrap items-center gap-3">

                  <h2 className="text-2xl font-bold">
                    {selectedProblem.title}
                  </h2>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${getDifficultyStyle(
                      selectedProblem.difficulty
                    )}`}
                  >
                    {selectedProblem.difficulty}
                  </span>

                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400">
                    {selectedProblem.points} Points
                  </span>

                  {submittedProblems.includes(
                    selectedProblem.id
                  ) && (
                    <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                      ✓ Submitted
                    </span>
                  )}

                </div>

              </div>

              {/* PROBLEM */}

              <div className="p-6">

                <h3 className="text-lg font-semibold">
                  Problem
                </h3>

                <p className="mt-3 leading-7 text-slate-300">
                  {selectedProblem.description}
                </p>

              </div>

              {/* CODE */}

              <div className="border-t border-slate-800 p-6">

                <h3 className="mb-3 text-lg font-semibold">
                  Code
                </h3>

                <textarea
                  value={
                    codes[
                      selectedProblem.id
                    ]
                  }
                  onChange={(e) =>
                    handleCodeChange(
                      e.target.value
                    )
                  }
                  disabled={
                    contestEnded ||
                    contestSubmitted ||
                    isRunning
                  }
                  spellCheck={false}
                  className="h-72 w-full resize-none rounded-xl border border-slate-700 bg-slate-950 p-5 font-mono text-sm leading-6 text-slate-200 outline-none transition placeholder:text-slate-600 focus:border-cyan-500 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="// Write your solution here..."
                />

                {/* BUTTONS */}

                <div className="mt-4 flex gap-3">

                  <button
                    onClick={
                      handleRunCode
                    }
                    disabled={
                      contestEnded ||
                      contestSubmitted ||
                      isRunning
                    }
                    className="rounded-lg border border-slate-700 px-5 py-2.5 font-medium transition hover:border-cyan-400 hover:text-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isRunning
                      ? "Running..."
                      : "▶ Run Code"}
                  </button>

                  <button
                    onClick={
                      handleSubmitCode
                    }
                    disabled={
                      contestEnded ||
                      contestSubmitted ||
                      isRunning
                    }
                    className="rounded-lg bg-cyan-500 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isRunning
                      ? "Please wait..."
                      : submittedProblems.includes(
                          selectedProblem.id
                        )
                      ? "✓ Submitted"
                      : "✓ Submit"}
                  </button>

                </div>

              </div>

              {/* OUTPUT */}

              {output && (
                <div className="border-t border-slate-800 p-6">

                  <h3 className="mb-3 text-lg font-semibold">
                    Output
                  </h3>

                  <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950 p-5 font-mono text-sm leading-6 text-slate-300">
                    {output}
                  </pre>

                </div>
              )}

            </div>

          </section>

        </div>

      </main>

    </div>
  );
}

export default ContestArena;