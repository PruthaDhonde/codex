import { useState } from "react";
import Navbar from "../components/Navbar";

function Discuss() {
  const [showModal, setShowModal] = useState(false);

  const [questions, setQuestions] = useState([
    {
      id: 1,
      category: "DSA",
      title: "How do I optimize this binary search solution?",
      description:
        "I am getting TLE on one of the hidden test cases. Can someone help me understand where I can optimize the solution?",
      author: "Rahul",
      replies: 24,
      views: "1.2K",
      time: "2 hours ago",
    },
    {
      id: 2,
      category: "Python",
      title: "Best way to handle large datasets in Python?",
      description:
        "I am working with a large dataset and want to improve memory usage and execution time.",
      author: "Priya",
      replies: 18,
      views: "842",
      time: "4 hours ago",
    },
    {
      id: 3,
      category: "JavaScript",
      title: "React state management — what should I use?",
      description:
        "For a medium-sized project, would you recommend Context API, Redux, Zustand, or something else?",
      author: "DevCoder",
      replies: 31,
      views: "1.7K",
      time: "6 hours ago",
    },
    {
      id: 4,
      category: "Competitive Programming",
      title: "How do you prepare for coding contests?",
      description:
        "Looking for tips and strategies to improve contest performance and problem-solving speed.",
      author: "Aarav",
      replies: 42,
      views: "2.4K",
      time: "Yesterday",
    },
  ]);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("DSA");
  const [description, setDescription] = useState("");

  const handlePostQuestion = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      return;
    }

    const newQuestion = {
      id: Date.now(),
      category,
      title: title.trim(),
      description: description.trim(),
      author: "You",
      replies: 0,
      views: 0,
      time: "Just now",
    };

    setQuestions((prevQuestions) => [
      newQuestion,
      ...prevQuestions,
    ]);

    // Clear form
    setTitle("");
    setCategory("DSA");
    setDescription("");

    // Close modal
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* =========================
          NAVBAR
      ========================= */}
      <Navbar />


      {/* =========================
          MAIN CONTENT
      ========================= */}
      <main className="mx-auto max-w-7xl px-6 py-12">

        {/* =========================
            HEADER
        ========================= */}
        <div className="mb-10 flex items-start justify-between">

          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-cyan-400">
              <span className="h-2 w-2 rounded-full bg-cyan-400"></span>
              COMMUNITY
            </div>

            <h1 className="text-5xl font-bold text-white">
              Discuss
            </h1>

            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-400">
              Ask questions, share solutions, learn from other developers,
              and discuss everything related to coding.
            </p>
          </div>


          {/* =========================
              ASK QUESTION BUTTON
          ========================= */}
          <button
            onClick={() => setShowModal(true)}
            className="
              mt-10
              rounded-xl
              bg-cyan-500
              px-6
              py-4
              font-semibold
              text-slate-950
              transition
              hover:bg-cyan-400
              hover:shadow-lg
              hover:shadow-cyan-500/20
              active:scale-95
            "
          >
            + &nbsp; Ask Question
          </button>

        </div>


        {/* =========================
            STATS
        ========================= */}
        <div className="mb-9 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <p className="text-sm text-slate-400">
              Discussions
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              12.4K
            </h2>

            <p className="mt-2 text-sm text-cyan-400">
              +18% this month
            </p>
          </div>


          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <p className="text-sm text-slate-400">
              Questions Solved
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              8.7K
            </h2>

            <p className="mt-2 text-sm text-emerald-400">
              70% solution rate
            </p>
          </div>


          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <p className="text-sm text-slate-400">
              Community Members
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              10K+
            </h2>

            <p className="mt-2 text-sm text-cyan-400">
              Developers worldwide
            </p>
          </div>


          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <p className="text-sm text-slate-400">
              Online Now
            </p>

            <h2 className="mt-2 flex items-center gap-2 text-3xl font-bold">
              <span className="h-3 w-3 rounded-full bg-emerald-400"></span>
              248
            </h2>

            <p className="mt-2 text-sm text-emerald-400">
              Active members
            </p>
          </div>

        </div>


        {/* =========================
            ANNOUNCEMENT
        ========================= */}
        <div className="mb-9 flex items-center justify-between rounded-2xl border border-cyan-900 bg-slate-900/80 p-6">

          <div className="flex items-center gap-5">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-950 text-2xl">
              📢
            </div>

            <div>
              <div className="mb-1 flex items-center gap-2">
                <span className="rounded-full bg-cyan-950 px-3 py-1 text-xs font-semibold text-cyan-400">
                  Announcement
                </span>

                <span className="text-sm text-slate-500">
                  Codex Community
                </span>
              </div>

              <h3 className="font-semibold text-white">
                Welcome to the Codex Developer Community
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Share your ideas, ask questions, and help other developers
                improve their coding skills.
              </p>
            </div>

          </div>

          <button className="font-semibold text-cyan-400 hover:text-cyan-300">
            Read more →
          </button>

        </div>


        {/* =========================
            SEARCH + FILTERS
        ========================= */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            <div className="relative w-full lg:max-w-xl">

              <span className="absolute left-4 top-1/2 -translate-y-1/2">
                🔍
              </span>

              <input
                type="text"
                placeholder="Search discussions..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-700
                  bg-slate-950
                  px-12
                  py-4
                  text-sm
                  text-white
                  outline-none
                  placeholder:text-slate-500
                  focus:border-cyan-500
                "
              />

            </div>


            <div className="flex items-center gap-3">

              <span className="text-sm text-slate-500">
                Sort by
              </span>

              <button className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300">
                Latest ▼
              </button>

            </div>

          </div>


          {/* CATEGORY BUTTONS */}
          <div className="mt-5 flex flex-wrap gap-3">

            {[
              "All",
              "DSA",
              "JavaScript",
              "Python",
              "C++",
              "Competitive Programming",
              "Web Development",
            ].map((item) => (
              <button
                key={item}
                className={`
                  rounded-full
                  px-5
                  py-2
                  text-sm
                  transition
                  ${
                    item === "All"
                      ? "bg-cyan-500 font-semibold text-slate-950"
                      : "border border-slate-700 text-slate-300 hover:border-cyan-500 hover:text-cyan-400"
                  }
                `}
              >
                {item}
              </button>
            ))}

          </div>

        </div>


        {/* =========================
            DISCUSSION POSTS
        ========================= */}
        <div className="mt-8 space-y-4">

          {questions.map((question) => (
            <DiscussionCard
              key={question.id}
              {...question}
            />
          ))}

        </div>

      </main>


      {/* =====================================================
          ASK QUESTION MODAL
      ===================================================== */}
      {showModal && (
        <div
          className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-black/70
            px-4
            backdrop-blur-sm
          "
          onClick={() => setShowModal(false)}
        >

          <div
            className="
              w-full
              max-w-2xl
              rounded-2xl
              border
              border-slate-700
              bg-slate-900
              p-7
              shadow-2xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}
            <div className="mb-6 flex items-center justify-between">

              <div>
                <h2 className="text-2xl font-bold text-white">
                  Ask a Question
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Share your question with the Codex community.
                </p>
              </div>


              <button
                onClick={() => setShowModal(false)}
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-lg
                  text-xl
                  text-slate-400
                  transition
                  hover:bg-slate-800
                  hover:text-white
                "
              >
                ×
              </button>

            </div>


            {/* FORM */}
            <form onSubmit={handlePostQuestion}>

              {/* TITLE */}
              <div className="mb-5">

                <label className="mb-2 block text-sm font-semibold text-slate-200">
                  Question Title
                </label>

                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. How can I optimize this algorithm?"
                  className="
                    w-full
                    rounded-xl
                    border
                    border-slate-700
                    bg-slate-950
                    px-4
                    py-3
                    text-sm
                    text-white
                    outline-none
                    placeholder:text-slate-600
                    focus:border-cyan-500
                  "
                  required
                />

              </div>


              {/* CATEGORY */}
              <div className="mb-5">

                <label className="mb-2 block text-sm font-semibold text-slate-200">
                  Category
                </label>

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="
                    w-full
                    rounded-xl
                    border
                    border-slate-700
                    bg-slate-950
                    px-4
                    py-3
                    text-sm
                    text-white
                    outline-none
                    focus:border-cyan-500
                  "
                >
                  <option>DSA</option>
                  <option>JavaScript</option>
                  <option>Python</option>
                  <option>C++</option>
                  <option>Competitive Programming</option>
                  <option>Web Development</option>
                </select>

              </div>


              {/* DESCRIPTION */}
              <div className="mb-6">

                <label className="mb-2 block text-sm font-semibold text-slate-200">
                  Description
                </label>

                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain your problem in detail..."
                  rows="6"
                  className="
                    w-full
                    resize-none
                    rounded-xl
                    border
                    border-slate-700
                    bg-slate-950
                    px-4
                    py-3
                    text-sm
                    text-white
                    outline-none
                    placeholder:text-slate-600
                    focus:border-cyan-500
                  "
                  required
                />

              </div>


              {/* BUTTONS */}
              <div className="flex justify-end gap-3">

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="
                    rounded-xl
                    border
                    border-slate-700
                    px-5
                    py-3
                    text-sm
                    font-semibold
                    text-slate-300
                    transition
                    hover:bg-slate-800
                  "
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="
                    rounded-xl
                    bg-cyan-500
                    px-6
                    py-3
                    text-sm
                    font-semibold
                    text-slate-950
                    transition
                    hover:bg-cyan-400
                  "
                >
                  Post Question
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}


/* =====================================================
   DISCUSSION CARD
===================================================== */

function DiscussionCard({
  category,
  title,
  description,
  author,
  replies,
  views,
  time,
}) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-slate-800
        bg-slate-900/60
        p-6
        transition
        hover:border-slate-700
        hover:bg-slate-900
      "
    >

      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

        <div className="flex-1">

          <div className="mb-3 flex items-center gap-3">

            <span className="rounded-full bg-cyan-950 px-3 py-1 text-xs font-semibold text-cyan-400">
              {category}
            </span>

            <span className="text-xs text-slate-500">
              {time}
            </span>

          </div>


          <h3 className="text-lg font-semibold text-white transition hover:text-cyan-400">
            {title}
          </h3>


          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
            {description}
          </p>


          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">

            <span>
              Asked by{" "}
              <span className="text-slate-300">
                {author}
              </span>
            </span>

            <span>•</span>

            <span>
              💬 {replies} replies
            </span>

            <span>•</span>

            <span>
              👁 {views} views
            </span>

          </div>

        </div>


        <button className="text-sm font-semibold text-cyan-400 hover:text-cyan-300">
          View discussion →
        </button>

      </div>

    </div>
  );
}

export default Discuss;