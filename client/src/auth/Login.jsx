import { useState } from "react";
import "../auth.css";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (!formData.password.trim()) {
      setError("Please enter your password.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Invalid email or password.");
        return;
      }

    // Save logged-in user so Navbar can detect the session
localStorage.setItem(
  "codex_user",
  JSON.stringify(data.user)
);

alert("Login successful!");

      // After successful login → Onboarding
      navigate("/onboarding");

    } catch (error) {
      setError("Unable to connect to server.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar for Login page */}
      <Navbar authPage />

      {/* Login Section */}
      <div className="auth-page">

        <div className="auth-card">

          {/* Logo */}
          <div className="auth-logo">
            <div className="logo-symbol">&lt;/&gt;</div>
            <h1>Codex</h1>
          </div>

          {/* Heading */}
          <h2>Welcome back</h2>

          <p className="auth-subtitle">
            Sign in to continue solving problems.
          </p>

          {/* Login Form */}
          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* Password */}
            <div className="form-group">

              <label>Password</label>

              <div className="password-wrapper">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>

            {/* Error */}
            {error && (
              <div className="auth-error">
                {error}
              </div>
            )}

            {/* Sign In */}
            <button
              type="submit"
              className="auth-button"
            >
              Sign In
            </button>

          </form>

          {/* Terms */}
          <div className="auth-terms">
            By continuing, you agree to our{" "}
            <span>Terms</span> &{" "}
            <span>Privacy Policy</span>.
          </div>

          {/* Links */}
          <div className="auth-links">

            <span>
              Forgot Password?
            </span>

            <Link to="/register">
              Sign Up
            </Link>

          </div>

          {/* Divider */}
          <div className="auth-divider">
            <span>or continue with</span>
          </div>

          {/* Social Login */}
          <div className="social-login">

            <button type="button">
              G
            </button>

            <button type="button">
              ⌘
            </button>

            <button type="button">
              •••
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;