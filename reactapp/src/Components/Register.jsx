import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../apiconfig";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobileNumber: "",
    email: "",
    password: "",
    role: "Learner",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Sending formData:", formData);
      const res = await api.post("/users/signup", formData);

      if (res.data.message === "Success") {
        navigate("/login");
      } else {
        setError(res.data.message || "Registration failed.");
      }
    } catch (err) {
      console.error("Signup error:", err.response?.data || err.message);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        {/* Left section — form */}
        <div className="register-left">
          <h2>Register for SkillForge</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="mobileNumber"
              placeholder="Mobile Number"
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />
            <select name="role" onChange={handleChange}>
              <option value="Learner">Learner</option>
              <option value="Mentor">Mentor</option>
            </select>

            {error && <p className="error">{error}</p>}

            <button type="submit" className="register-btn">
              Register
            </button>
          </form>

          <p className="login-text">
            Already have an account? <a href="/login">Login</a>
          </p>
        </div>

        {/* Right section — branding */}
        <div className="register-right">
          <h1>SkillForge</h1>
          <p>Level up your learning journey</p>
        </div>
      </div>
    </div>
  );
};

export default Register;
