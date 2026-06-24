import React from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => navigate("/")}>
        SkillForge
      </div>

      <ul className="navbar-links">
        <li onClick={() => navigate("/")}>Home</li>
        <li onClick={() => navigate("/courses")}>Courses</li>
        <li onClick={() => navigate("/about")}>About</li>
        <li onClick={() => navigate("/contact")}>Contact</li>
      </ul>

      <div className="navbar-actions">
        <button className="btn-outline" onClick={() => navigate("/login")}>
          Login
        </button>
        <button className="btn-filled" onClick={() => navigate("/signup")}>
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
