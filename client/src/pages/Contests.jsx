import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Contests() {
  const navigate = useNavigate();
  const [contests, setContests] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

 useEffect(() => {
  fetch("http://localhost:5000/api/contests")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      console.log("Contests API response:", data);
      setContests(data);
      setLoading(false);
    })
    .catch((error) => {
      console.error("Error fetching contests:", error);
      setError(error.message);
      setLoading(false);
    });
}, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* ==================================================
          NAVBAR
      ================================================== */}

      <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center px-6 py-4">

          {/* LOGO */}
          <button
            onClick={() => navigate("/")}
            className="text-xl font-bold tracking-wide text-cyan-400 transition hover:text-cyan-300"
          >
            CODEX
          </button>

          {/* NAVIGATION */}
          <div className="ml-16 flex items-center gap-8">

            {/* PROBLEMS */}
            <button
              onClick={() => navigate("/problems")}
              className="py-2 text-sm font-medium text-slate-400 transition hover:text-cyan-400"
            >
              Problems
            </button>

            {/* CONTESTS - ACTIVE */}
            <button
              onClick={() => navigate("/contests")}
              className="relative py-2 text-sm font-medium text-cyan-400"
            >
              Contests

              <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-cyan-400" />
            </button>

            {/* LEADERBOARD */}
            <button
  onClick={() =>
    navigate("/leaderboard", {
      state: {
        fromContestMain: true,
      },
    })
  }
>
  Leaderboard
</button>

            {/* DISCUSS */}
            <button
              onClick={() => navigate("/discuss")}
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

          <p className="text-sm font-medium tracking-wide text-cyan-400">
            COMPETE
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            Contests
          </h1>

          <p className="mt-3 max-w-2xl text-slate-400">
            Challenge yourself, compete with other coders,
            and improve your problem-solving skills.
          </p>

        </div>

      </section>

      {/* ==================================================
          MAIN CONTENT
      ================================================== */}

      <main className="mx-auto max-w-7xl px-6 py-10">

        {/* ==================================================
            UPCOMING CONTEST
        ================================================== */}

        <section className="mb-12">

          <div className="mb-5 flex items-center justify-between">

            <div>
              <h2 className="text-2xl font-bold">
                Upcoming Contests
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Get ready for the next challenge.
              </p>
            </div>

          </div>

          {/* CONTEST CARD */}

          <div className="overflow-hidden rounded-2xl border border-cyan-500/20 bg-slate-900 shadow-lg shadow-cyan-500/5">

            <div className="border-b border-slate-800 px-6 py-6">

              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                <div>

                  <div className="mb-3 inline-flex rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-400">
                    UPCOMING
                  </div>

                  <h3 className="text-2xl font-bold">
                    {loading
  ? "Loading..."
  : error
    ? "Failed to load contest"
    : contests.length > 0
      ? contests[0].title
      : "No contests found"}
                  </h3>

                  <p className="mt-2 max-w-2xl text-slate-400">
                    Test your skills with a collection of
                    coding problems ranging from easy to hard.
                  </p>

                </div>

                <button
  onClick={() => navigate("/contest/1")}
  className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
>
  View Contest
</button>
              </div>

            </div>

            {/* CONTEST DETAILS */}

            <div className="grid grid-cols-1 divide-y divide-slate-800 md:grid-cols-3 md:divide-x md:divide-y-0">

              <div className="px-6 py-5">

                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Starts
                </p>

                <p className="mt-1 font-medium text-slate-200">
                  Coming Soon
                </p>

              </div>

              <div className="px-6 py-5">

                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Duration
                </p>

                <p className="mt-1 font-medium text-slate-200">
                  90 Minutes
                </p>

              </div>

              <div className="px-6 py-5">

                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Problems
                </p>

                <p className="mt-1 font-medium text-slate-200">
                  5 Problems
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* ==================================================
            LIVE CONTESTS
        ================================================== */}

        <section className="mb-12">

          <div className="mb-5">

            <h2 className="text-2xl font-bold">
              Live Contests
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Contests currently in progress.
            </p>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-12 text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-800 text-2xl">
              ⚡
            </div>

            <h3 className="mt-4 text-lg font-semibold">
              No live contests
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              There are currently no contests running.
              Check back when the next contest begins.
            </p>

          </div>

        </section>

        {/* ==================================================
            PAST CONTESTS
        ================================================== */}

        <section>

          <div className="mb-5">

            <h2 className="text-2xl font-bold">
              Past Contests
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View previous contests and their results.
            </p>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-12 text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-800 text-2xl">
              🏆
            </div>

            <h3 className="mt-4 text-lg font-semibold">
              No past contests
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              Completed contests will appear here.
            </p>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Contests;