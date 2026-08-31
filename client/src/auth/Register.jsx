import { useState } from "react";
import "../auth.css";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

    if (!formData.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (!formData.password.trim()) {
      setError("Please enter a password.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message ||
          data.error ||
          "Registration failed."
        );
        return;
      }

      alert("Registration successful!");

      // After successful registration
      // → go to onboarding
      navigate("/onboarding");

    } catch (error) {
      setError("Unable to connect to server.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* NAVBAR */}
      <Navbar />

      {/* REGISTER PAGE */}
      <div className="auth-page">

        <div className="auth-card">

          {/* LOGO */}
          <div className="auth-logo">

            <div className="logo-symbol">
              &lt;/&gt;
            </div>

            <h1>Codex</h1>

          </div>

          {/* TITLE */}
          <h2>Create your account</h2>

          <p className="auth-subtitle">
            Join Codex and start solving problems.
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit}>

            {/* NAME */}
            <div className="form-group">

              <label>Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
              />

            </div>

            {/* EMAIL */}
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

            {/* PASSWORD */}
            <div className="form-group">

              <label>Password</label>

              <div className="password-wrapper">

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>

            {/* CONFIRM PASSWORD */}
            <div className="form-group">

              <label>Confirm password</label>

              <div className="password-wrapper">

                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                >
                  {showConfirmPassword
                    ? "Hide"
                    : "Show"}
                </button>

              </div>

            </div>

            {/* ERROR */}
            {error && (
              <div className="auth-error">
                {error}
              </div>
            )}

            {/* SIGN UP */}
            <button
              type="submit"
              className="auth-button"
            >
              Sign Up
            </button>

          </form>

          {/* TERMS */}
          <div className="auth-terms">

            By continuing, you agree to our{" "}

            <span>Terms</span> &{" "}

            <span>Privacy Policy</span>.

          </div>

          {/* LOGIN */}
          <div className="auth-links">

            <span>
              Already have an account?
            </span>

            <Link to="/login">
              Sign In
            </Link>

          </div>

          {/* DIVIDER */}
          <div className="auth-divider">

            <span>
              or continue with
            </span>

          </div>

          {/* SOCIAL LOGIN */}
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

export default Register;