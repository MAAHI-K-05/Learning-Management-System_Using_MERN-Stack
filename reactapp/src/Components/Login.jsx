import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../apiconfig";
import "./Login.css";
import loginImage from "../assets/login-illustration.svg";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(""); // ✅ new
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await api.post("/users/login", formData);
      console.log("Full Login response:", response.data);

      const { message, token, user } = response.data;

      if (message === "Success" && token && user) {
        // Save token + user info
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        // ✅ Show success message
        setSuccess("Login successful! Redirecting...");
        setLoading(false);

        // Redirect after short delay
        setTimeout(() => {
          if (user.role === "Mentor") {
            navigate("/mentor/dashboard");
          } else if (user.role === "Learner") {
            navigate("/learner/dashboard");
          } else {
            navigate("/error");
          }
        }, 1500);
      } else {
        setError(response.data.message || "Invalid credentials");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Invalid credentials or server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-image">
          <img src={loginImage} alt="Login illustration" />
        </div>

        <div className="login-form">
          <h2>Welcome Back!</h2>

          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>} {/* ✅ success text */}

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="register-link">
            Don’t have an account?{" "}
            <span onClick={() => navigate("/register")}>Register</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
