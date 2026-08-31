import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Onboarding() {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState(null);

  // Select an option only
  const handleOptionClick = (option) => {
    setSelectedOption(option);
  };

  // Go to Problems only after clicking Next
  const handleNext = () => {
    if (selectedOption) {
      navigate("/problems");
    }
  };

  // Skip onboarding
  const handleSkip = () => {
    navigate("/problems");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Top Navbar */}
      <header className="flex h-20 items-center justify-between border-b border-slate-800 px-8 md:px-16">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500 text-lg font-bold text-slate-950">
            C
          </div>

          <span className="text-2xl font-bold text-white">
            Codex
          </span>
        </div>

        {/* Skip */}
        <button
          onClick={handleSkip}
          className="text-sm font-medium text-slate-400 transition hover:text-cyan-400"
        >
          Skip
        </button>

      </header>

      {/* Main */}
      <main className="flex min-h-[calc(100vh-80px)] items-center justify-center px-6 py-12">

        <div className="w-full max-w-2xl">

          {/* Welcome Badge */}
          <div className="mb-6 flex justify-center">
            <div className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-400">
              🎉 Welcome to Codex!
            </div>
          </div>

          {/* Heading */}
          <div className="mb-10 text-center">

            <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              Hi Coder, what brought you here?
            </h1>

            <p className="mt-3 text-base text-slate-400">
              Tell us what you want to achieve with Codex.
            </p>

          </div>

          {/* Options */}
          <div className="space-y-5">

            {/* OPTION 1 */}
            <button
              type="button"
              onClick={() => handleOptionClick("learn")}
              className={`group flex w-full items-center justify-between rounded-2xl border p-6 text-left transition-all duration-200 ${
                selectedOption === "learn"
                  ? "border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/10"
                  : "border-slate-700 bg-slate-900 hover:border-cyan-500/60"
              }`}
            >

              <div className="flex items-center gap-5">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl">
                  🏆
                </div>

                <div>

                  <h2 className="text-lg font-semibold text-white">
                    Learn and enhance coding skills
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    Practice problems and improve your programming skills.
                  </p>

                </div>

              </div>

              {/* Radio */}
              <div
                className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 ${
                  selectedOption === "learn"
                    ? "border-cyan-400"
                    : "border-slate-600"
                }`}
              >
                {selectedOption === "learn" && (
                  <div className="h-3 w-3 rounded-full bg-cyan-400" />
                )}
              </div>

            </button>

            {/* OPTION 2 */}
            <button
              type="button"
              onClick={() => handleOptionClick("interview")}
              className={`group flex w-full items-center justify-between rounded-2xl border p-6 text-left transition-all duration-200 ${
                selectedOption === "interview"
                  ? "border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/10"
                  : "border-slate-700 bg-slate-900 hover:border-cyan-500/60"
              }`}
            >

              <div className="flex items-center gap-5">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl">
                  💼
                </div>

                <div>

                  <h2 className="text-lg font-semibold text-white">
                    Prepare for interviews and get job offers
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    Build interview skills and prepare for coding rounds.
                  </p>

                </div>

              </div>

              {/* Radio */}
              <div
                className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 ${
                  selectedOption === "interview"
                    ? "border-cyan-400"
                    : "border-slate-600"
                }`}
              >
                {selectedOption === "interview" && (
                  <div className="h-3 w-3 rounded-full bg-cyan-400" />
                )}
              </div>

            </button>

          </div>

          {/* NEXT BUTTON */}
          <div className="mt-10 flex justify-center">

            <button
              type="button"
              onClick={handleNext}
              disabled={!selectedOption}
              className={`rounded-xl px-10 py-3 text-sm font-semibold transition-all duration-200 ${
                selectedOption
                  ? "bg-cyan-600 text-white shadow-lg shadow-cyan-500/20 hover:bg-cyan-500 hover:shadow-cyan-500/30"
                  : "cursor-not-allowed bg-slate-800 text-slate-500"
              }`}
            >
              Next →
            </button>

          </div>

          {/* Bottom Text */}
          <p className="mt-6 text-center text-xs text-slate-500">
            You can always change your learning goals later.
          </p>

        </div>

      </main>
    </div>
  );
}

export default Onboarding;