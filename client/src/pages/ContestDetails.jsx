import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ContestDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [contest, setContest] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/contests/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setContest(data);
      })
      .catch((error) => {
        console.error("Error fetching contest:", error);
      });
  }, [id]);

  if (!contest) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <h1 className="text-2xl font-bold">
          Loading contest...
        </h1>
      </div>
    );
  }

  // Technical contest problems
  const problems = [
    {
      id: 1,
      title: "Two Sum",
      difficulty: "Easy",
      points: 100,
    },
    {
      id: 2,
      title: "Reverse a Linked List",
      difficulty: "Easy",
      points: 100,
    },
    {
      id: 3,
      title: "Longest Substring Without Repeating Characters",
      difficulty: "Medium",
      points: 200,
    },
    {
      id: 4,
      title: "Binary Tree Level Order Traversal",
      difficulty: "Medium",
      points: 200,
    },
    {
      id: 5,
      title: "Minimum Path Sum",
      difficulty: "Hard",
      points: 300,
    },
  ];

  // ==================================================
// START CONTEST
// ==================================================

const handleStartContest = () => {
  const savedUser = localStorage.getItem("codex_user");
  const currentUser = savedUser
    ? JSON.parse(savedUser)
    : null;

  const userId = currentUser?.id;

  if (!userId) {
    alert('Please login before starting the contest.');
navigate('/login');
return;
  }

  const storageKey = `codex_contest_start_${id}_${userId}`;

  const existingStartTime =
    localStorage.getItem(storageKey);

  if (!existingStartTime) {
    localStorage.setItem(
      storageKey,
      Date.now().toString()
    );
  }

  navigate(`/contest/${id}/arena`);
};

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* ==================================================
          HEADER
      ================================================== */}

      <div className="border-b border-slate-800 bg-slate-950">

        <div className="mx-auto max-w-7xl px-6 py-6">

          <button
            onClick={() => navigate("/contests")}
            className="mb-6 text-cyan-400 transition hover:text-cyan-300"
          >
            ← Back to Contests
          </button>

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

            <div>

              <p className="text-sm font-medium tracking-wide text-cyan-400">
                CODEX TECHNICAL CONTEST
              </p>

              <h1 className="mt-2 text-4xl font-bold">
                {contest.title}
              </h1>

              <p className="mt-3 max-w-2xl text-slate-400">
                {contest.description}
              </p>

            </div>

            {/* START CONTEST BUTTON */}

            <button
              onClick={handleStartContest}
              className="rounded-xl bg-cyan-500 px-7 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Start Contest
            </button>

          </div>

        </div>

      </div>

      {/* ==================================================
          CONTEST INFO
      ================================================== */}

      <main className="mx-auto max-w-7xl px-6 py-10">

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

          {/* DURATION */}

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">

            <p className="text-sm text-slate-500">
              Duration
            </p>

            <p className="mt-2 text-xl font-semibold">
              {contest.duration} Minutes
            </p>

          </div>

          {/* PROBLEMS */}

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">

            <p className="text-sm text-slate-500">
              Problems
            </p>

            <p className="mt-2 text-xl font-semibold">
              {problems.length} Problems
            </p>

          </div>

          {/* TOTAL POINTS */}

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">

            <p className="text-sm text-slate-500">
              Total Points
            </p>

            <p className="mt-2 text-xl font-semibold">
              900 Points
            </p>

          </div>

        </div>

        {/* ==================================================
            PROBLEMS
        ================================================== */}

        <section className="mt-12">

          <div className="mb-6">

            <h2 className="text-2xl font-bold">
              Contest Problems
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Solve the following programming problems to earn points.
            </p>

          </div>

          <div className="space-y-4">

            {problems.map((problem, index) => (

              <div
                key={problem.id}
                className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:border-cyan-500/40 md:flex-row md:items-center md:justify-between"
              >

                <div className="flex items-center gap-5">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 font-semibold text-cyan-400">
                    {index + 1}
                  </div>

                  <div>

                    <h3 className="text-lg font-semibold">
                      {problem.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {problem.points} points
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      problem.difficulty === "Easy"
                        ? "bg-green-500/10 text-green-400"
                        : problem.difficulty === "Medium"
                        ? "bg-yellow-500/10 text-yellow-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {problem.difficulty}
                  </span>

                  <button
                    onClick={() =>
                      navigate(`/problems/${problem.id}`)
                    }
                    className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium transition hover:border-cyan-400 hover:text-cyan-400"
                  >
                    Solve
                  </button>

                </div>

              </div>

            ))}

          </div>

        </section>

      </main>

    </div>
  );
}

export default ContestDetails;