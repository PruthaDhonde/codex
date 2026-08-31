import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main>
        {/* ================= HERO SECTION ================= */}
        <section className="relative overflow-hidden">

          {/* Background Glow */}
          <div className="absolute left-1/2 top-0 -z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center justify-center px-6 py-20">

            <div className="max-w-5xl text-center">

              {/* Badge */}
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                The next generation coding platform
              </div>

              {/* Heading */}
              <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
                Master Code.
                <br />

                <span className="text-cyan-400">
                  Compete. Get Better.
                </span>
              </h1>

              {/* Description */}
              <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-slate-400">
                Practice coding problems, compete in live contests,
                track your progress, and climb the leaderboard with
                developers around the world.
              </p>

              {/* Stats */}
              <div className="mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">

                <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-7 backdrop-blur">
                  <p className="text-4xl font-bold text-white">
                    500+
                  </p>

                  <p className="mt-2 text-sm text-slate-400">
                    Coding Problems
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-7 backdrop-blur">
                  <p className="text-4xl font-bold text-white">
                    50+
                  </p>

                  <p className="mt-2 text-sm text-slate-400">
                    Contests
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-7 backdrop-blur">
                  <p className="text-4xl font-bold text-white">
                    10K+
                  </p>

                  <p className="mt-2 text-sm text-slate-400">
                    Developers
                  </p>
                </div>

              </div>

            </div>
          </div>
        </section>


        {/* ================= EXPLORE CONTENT ================= */}
        <section
          id="explore-section"
          className="relative bg-slate-950 px-6 py-24"
        >

          <div className="mx-auto max-w-7xl">

            {/* Section Heading */}
            <div className="mb-14 text-center">

              <span className="inline-block rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300">
                Explore Codex
              </span>

              <h2 className="mt-5 text-4xl font-bold text-white sm:text-5xl">
                Everything you need to
                <span className="text-cyan-400"> level up.</span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-400">
                Practice problems, prepare for interviews, compete with
                developers, and track your coding journey — all in one place.
              </p>

            </div>


            {/* Feature Cards */}
            <div className="grid gap-6 md:grid-cols-3">

              {/* Card 1 */}
              <div className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/40">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl text-cyan-400">
                  ⚡
                </div>

                <h3 className="text-2xl font-bold text-white">
                  Coding Problems
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  Solve carefully designed coding challenges and improve
                  your problem-solving skills step by step.
                </p>

                <div className="mt-6 font-semibold text-cyan-400">
                  Practice Problems →
                </div>

              </div>


              {/* Card 2 */}
              <div className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/40">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl text-cyan-400">
                  🏆
                </div>

                <h3 className="text-2xl font-bold text-white">
                  Contests
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  Challenge yourself in coding contests and compete with
                  developers from the Codex community.
                </p>

                <div className="mt-6 font-semibold text-cyan-400">
                  Join Contests →
                </div>

              </div>


              {/* Card 3 */}
              <div className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/40">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl text-cyan-400">
                  📊
                </div>

                <h3 className="text-2xl font-bold text-white">
                  Leaderboard
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  Track your ranking and compete with developers across
                  the Codex community.
                </p>

                <div className="mt-6 font-semibold text-cyan-400">
                  Climb the Rankings →
                </div>

              </div>


              {/* Card 4 */}
              <div className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/40">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl text-cyan-400">
                  💻
                </div>

                <h3 className="text-2xl font-bold text-white">
                  Interview Prep
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  Prepare for technical interviews with carefully selected
                  coding challenges.
                </p>

                <div className="mt-6 font-semibold text-cyan-400">
                  Prepare for Interviews →
                </div>

              </div>


              {/* Card 5 */}
              <div className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/40">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl text-cyan-400">
                  🚀
                </div>

                <h3 className="text-2xl font-bold text-white">
                  Track Progress
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  Monitor your coding journey and keep improving every
                  single day.
                </p>

                <div className="mt-6 font-semibold text-cyan-400">
                  Start Your Journey →
                </div>

              </div>


              {/* Card 6 */}
              <div className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/40">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl text-cyan-400">
                  💬
                </div>

                <h3 className="text-2xl font-bold text-white">
                  Community
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  Discuss solutions, share ideas, and learn from other
                  developers.
                </p>

                <div className="mt-6 font-semibold text-cyan-400">
                  Join the Community →
                </div>

              </div>

            </div>


            {/* ================= BOTTOM CTA ================= */}
            <div className="mt-24 rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-cyan-500/10 px-6 py-16 text-center">

              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Ready to become a better coder?
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
                Start solving problems, improve your skills, and build
                your coding journey with Codex.
              </p>

              <Link
                to="/login"
                className="mt-8 inline-flex rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400"
              >
                Start Coding →
              </Link>

            </div>

          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;