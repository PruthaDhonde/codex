import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useEffect, useState } from "react";
import { useTheme } from "../ThemeContext";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const storedUser = localStorage.getItem("codex_user");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        setUser(null);
      }
    } else {
      setUser(null);
    }
  }, [location.pathname]);

  // ==================================================
  // PAGE CONDITIONS
  // ==================================================

  const isHomePage = location.pathname === "/";

  // LOGOUT IS ALLOWED ONLY ON DISCUSS PAGE
  const isDiscussPage = location.pathname === "/discuss";

  // ==================================================
  // LOGOUT
  // ==================================================

  const handleLogout = () => {
  const storedUser = localStorage.getItem("codex_user");

  if (storedUser) {
    try {
      const currentUser = JSON.parse(storedUser);

      // Remove this user's contest start time
      Object.keys(localStorage).forEach((key) => {
        if (
          key.startsWith("codex_contest_start_") &&
          key.endsWith(`_${currentUser.id}`)
        ) {
          localStorage.removeItem(key);
        }
      });
    } catch {
      console.log("Unable to read current user.");
    }
  }

  localStorage.removeItem("codex_user");
  setUser(null);
  navigate("/login");
};

  // ==================================================
  // ACTIVE NAVIGATION STYLE
  // ==================================================

  const getNavClass = (path) => {
    const isActive = location.pathname === path;

    return `
      text-sm
      transition
      ${
        isActive
          ? "font-semibold text-cyan-400"
          : "text-slate-300 hover:text-cyan-400"
      }
    `;
  };

  return (
    <nav className="border-b border-slate-800 bg-slate-950">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* ==================================================
            LEFT SIDE
            MOON BUTTON ONLY ON HOME PAGE + LOGO
        ================================================== */}

        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={
              theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-lg
              border
              border-slate-700
              bg-slate-900
              text-lg
              text-slate-200
              transition
              hover:border-cyan-400
              hover:text-cyan-400
            "
          >
            {theme === "dark" ? "🌙" : "☀️"}
          </button>

          <Link
            to="/"
            className="flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500 font-bold text-slate-950">
              C
            </div>

            <span className="text-xl font-bold text-white">
              Codex
            </span>
          </Link>

        </div>


        {/* ==================================================
            CENTER NAVIGATION
        ================================================== */}

        <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-8">

          {isHomePage ? (

            // HOME PAGE → ONLY EXPLORE

            <button
              onClick={() => {
                document
                  .getElementById("explore-section")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  });
              }}
              className="text-sm text-slate-300 transition hover:text-cyan-400"
            >
              Explore
            </button>

          ) : (

            // ALL OTHER PAGES → FULL NAVBAR

            <>
              <Link
                to="/problems"
                className={getNavClass("/problems")}
              >
                Problems
              </Link>

              <Link
                to="/contests"
                className={getNavClass("/contests")}
              >
                Contests
              </Link>

              <Link
                to="/leaderboard"
                className={getNavClass("/leaderboard")}
              >
                Leaderboard
              </Link>

              <Link
                to="/discuss"
                className={getNavClass("/discuss")}
              >
                Discuss
              </Link>
            </>

          )}

        </div>


        {/* ==================================================
            RIGHT SIDE
        ================================================== */}

        <div className="flex items-center gap-3">

          {isDiscussPage ? (

            // ==================================================
            // ONLY DISCUSS PAGE → LOGOUT
            // ==================================================

            <button
              onClick={handleLogout}
              className="
                rounded-lg
                bg-cyan-500
                px-5
                py-2
                text-sm
                font-semibold
                text-slate-950
                transition
                hover:bg-cyan-400
              "
            >
              Logout
            </button>

          ) : (

            // ==================================================
            // EVERY OTHER PAGE → SIGN IN + SIGN UP
            // ==================================================

            <>
              <Link
                to="/login"
                className="
                  rounded-lg
                  px-4
                  py-2
                  text-sm
                  text-slate-300
                  transition
                  hover:text-white
                "
              >
                Sign in
              </Link>

              <Link
                to="/register"
                className="
                  rounded-lg
                  bg-cyan-500
                  px-4
                  py-2
                  text-sm
                  font-semibold
                  text-slate-950
                  transition
                  hover:bg-cyan-400
                "
              >
                Sign up
              </Link>
            </>

          )}

        </div>

      </div>
    </nav>
  );
}

export default Navbar;