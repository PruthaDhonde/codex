import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Leaderboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==================================================
  // SHOW NAVBAR ONLY WHEN OPENED FROM CONTEST MAIN PAGE
  // ==================================================

  const showNavbar =
    location.state?.fromContestMain === true;

  // ==================================================
  // FETCH LEADERBOARD FROM BACKEND
  // ==================================================

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/api/leaderboard"
        );

        if (!response.ok) {
          throw new Error(
            "Failed to load leaderboard"
          );
        }

        const data = await response.json();

        setLeaderboard(data);
      } catch (err) {
        console.error(
          "Leaderboard error:",
          err
        );

        setError(
          "Unable to load leaderboard."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  // ==================================================
  // FIND CURRENT USER
  // ==================================================

  const currentUser = leaderboard.find(
    (user) =>
      user.username === "@prutha" ||
      user.username === "prutha" ||
      user.name === "Prutha Dhonde"
  );

  // ==================================================
  // NAVBAR
  // ==================================================

  const Navbar = () => (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottom:
          "1px solid var(--border-color)",
        background:
          "var(--bg-main)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* CODEX LOGO */}

        <button
          onClick={() =>
            navigate("/")
          }
          style={{
            border: "none",
            background: "transparent",
            color: "var(--accent)",
            fontSize: "20px",
            fontWeight: "700",
            letterSpacing: "1px",
            cursor: "pointer",
            padding: 0,
          }}
        >
          CODEX
        </button>

        {/* NAVIGATION */}

        <div
          style={{
            marginLeft: "64px",
            display: "flex",
            alignItems: "center",
            gap: "32px",
          }}
        >
          {/* PROBLEMS */}

          <button
            onClick={() =>
              navigate("/problems")
            }
            style={{
              position: "relative",
              border: "none",
              background: "transparent",
              color: "var(--text-secondary)",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
              padding: "8px 0",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color =
                "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color =
                "var(--text-secondary)";
            }}
          >
            Problems
          </button>

          {/* CONTESTS */}

          <button
            onClick={() =>
              navigate("/contests")
            }
            style={{
              position: "relative",
              border: "none",
              background: "transparent",
              color: "var(--text-secondary)",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
              padding: "8px 0",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color =
                "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color =
                "var(--text-secondary)";
            }}
          >
            Contests
          </button>

          {/* LEADERBOARD - ACTIVE */}

          <button
            onClick={() =>
              navigate("/leaderboard", {
                state: {
                  fromContestMain: true,
                },
              })
            }
            style={{
              position: "relative",
              border: "none",
              background: "transparent",
              color: "var(--accent)",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
              padding: "8px 0",
            }}
          >
            Leaderboard

            <span
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                width: "100%",
                height: "2px",
                borderRadius: "999px",
                background: "var(--accent)",
              }}
            />
          </button>

          {/* DISCUSS */}

          <button
            onClick={() =>
              navigate("/discuss")
            }
            style={{
              position: "relative",
              border: "none",
              background: "transparent",
              color: "var(--text-secondary)",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
              padding: "8px 0",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color =
                "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color =
                "var(--text-secondary)";
            }}
          >
            Discuss
          </button>
        </div>
      </div>
    </nav>
  );

  // ==================================================
  // MAIN PAGE
  // ==================================================

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg-main)",
        color: "var(--text-main)",
        fontFamily:
          "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* ==================================================
          NAVBAR
          ONLY SHOWN WHEN COMING FROM CONTEST MAIN PAGE
      ================================================== */}

      {showNavbar && <Navbar />}

      {/* ==================================================
          PAGE CONTENT
      ================================================== */}

      <div
        style={{
          padding: "60px 8%",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >

          {/* ==================================================
              PAGE HEADER
          ================================================== */}

          <div
            style={{
              color: "var(--accent)",
              fontSize: "16px",
              fontWeight: "700",
              letterSpacing: "1px",
              marginBottom: "12px",
            }}
          >
            CODEX
          </div>

          <h1
            style={{
              fontSize: "48px",
              fontWeight: "500",
              margin: "0 0 12px",
            }}
          >
            Leaderboard
          </h1>

          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "18px",
              marginBottom: "40px",
            }}
          >
            See how you rank against other Codex users.
          </p>

          {/* ==================================================
              LEADERBOARD CARD
          ================================================== */}

          <div
            style={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-color)",
              borderRadius: "16px",
              overflow: "hidden",
            }}
          >

            {/* TABLE HEADER */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "80px 1fr 150px 150px 150px",
                padding: "20px 28px",
                background: "var(--bg-card)",
                color: "var(--text-secondary)",
                fontSize: "14px",
                fontWeight: "600",
              }}
            >
              <div>RANK</div>
              <div>USER</div>
              <div>SOLVED</div>
              <div>POINTS</div>
              <div>RATING</div>
            </div>

            {/* ==================================================
                LOADING
            ================================================== */}

            {loading && (
              <div
                style={{
                  padding: "60px",
                  textAlign: "center",
                  color: "var(--text-secondary)",
                }}
              >
                Loading leaderboard...
              </div>
            )}

            {/* ==================================================
                ERROR
            ================================================== */}

            {!loading && error && (
              <div
                style={{
                  padding: "60px",
                  textAlign: "center",
                  color: "#f87171",
                }}
              >
                {error}
              </div>
            )}

            {/* ==================================================
                EMPTY
            ================================================== */}

            {!loading &&
              !error &&
              leaderboard.length === 0 && (
                <div
                  style={{
                    padding: "60px",
                    textAlign: "center",
                    color: "var(--text-secondary)",
                  }}
                >
                  No leaderboard data available yet.
                </div>
              )}

            {/* ==================================================
                LEADERBOARD DATA
            ================================================== */}

            {!loading &&
              !error &&
              leaderboard.map(
                (user, index) => (
                  <div
                    key={
                      user.id ||
                      user.username ||
                      index
                    }
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "80px 1fr 150px 150px 150px",
                      alignItems: "center",
                      padding: "22px 28px",
                      borderTop:
                        "1px solid var(--border-color)",
                      transition:
                        "background 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background =
                        "var(--bg-card-hover)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        "transparent";
                    }}
                  >

                    {/* RANK */}

                    <div
                      style={{
                        fontSize: "20px",
                        fontWeight: "700",
                        color:
                          user.rank === 1
                            ? "#facc15"
                            : user.rank === 2
                            ? "#cbd5e1"
                            : user.rank === 3
                            ? "#d97706"
                            : "var(--text-secondary)",
                      }}
                    >
                      {user.rank === 1
                        ? "🥇"
                        : user.rank === 2
                        ? "🥈"
                        : user.rank === 3
                        ? "🥉"
                        : `#${user.rank}`}
                    </div>

                    {/* USER */}

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                      }}
                    >
                      <div
                        style={{
                          width: "44px",
                          height: "44px",
                          borderRadius: "50%",
                          background:
                            "linear-gradient(135deg,#06b6d4,#2563eb)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "700",
                          fontSize: "17px",
                        }}
                      >
                        {(user.name || "U")
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div>
                        <div
                          style={{
                            fontWeight: "600",
                            fontSize: "16px",
                          }}
                        >
                          {user.name}
                        </div>

                        <div
                          style={{
                            color: "var(--text-secondary)",
                            fontSize: "13px",
                            marginTop: "3px",
                          }}
                        >
                          {user.username}
                        </div>
                      </div>
                    </div>

                    {/* SOLVED */}

                    <div
                      style={{
                        color: "var(--text-main)",
                        fontWeight: "600",
                      }}
                    >
                      {Number(
                        user.solved || 0
                      )}
                    </div>

                    {/* POINTS */}

                    <div
                      style={{
                        color: "var(--accent)",
                        fontWeight: "700",
                      }}
                    >
                      {Number(
                        user.points || 0
                      ).toLocaleString()}
                    </div>

                    {/* RATING */}

                    <div>
                      <span
                        style={{
                          background:
                            "var(--badge-bg)",
                          color: "var(--badge-text)",
                          padding:
                            "7px 12px",
                          borderRadius: "8px",
                          fontWeight: "600",
                        }}
                      >
                        {Number(
                          user.rating || 0
                        )}
                      </span>
                    </div>
                  </div>
                )
              )}
          </div>

          {/* ==================================================
              YOUR POSITION
          ================================================== */}

          {!loading &&
            !error &&
            currentUser && (
              <div
                style={{
                  marginTop: "24px",
                  background: "var(--bg-secondary)",
                  border:
                    "1px solid var(--border-accent)",
                  borderRadius: "14px",
                  padding: "22px 28px",
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "13px",
                      marginBottom: "5px",
                    }}
                  >
                    YOUR CURRENT POSITION
                  </div>

                  <div
                    style={{
                      fontSize: "22px",
                      fontWeight: "700",
                    }}
                  >
                    #{currentUser.rank} —{" "}
                    {currentUser.name}
                  </div>
                </div>

                <div
                  style={{
                    color: "var(--accent)",
                    fontSize: "18px",
                    fontWeight: "700",
                  }}
                >
                  {Number(
                    currentUser.points || 0
                  ).toLocaleString()}{" "}
                  Points
                </div>
              </div>
            )}

          {/* ==================================================
              BACK TO CONTEST
              ONLY FOR SUBMISSION LEADERBOARD
          ================================================== */}

          {!showNavbar && (
            <div
              style={{
                marginTop: "24px",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <button
                onClick={() =>
                  navigate("/contest/1")
                }
                style={{
                  padding: "12px 24px",
                  background: "var(--bg-secondary)",
                  color: "var(--accent)",
                  border:
                    "1px solid var(--border-accent)",
                  borderRadius: "10px",
                  fontSize: "15px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background =
                    "var(--bg-card-hover)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background =
                    "var(--bg-secondary)";
                }}
              >
                ← Back to Contest
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;