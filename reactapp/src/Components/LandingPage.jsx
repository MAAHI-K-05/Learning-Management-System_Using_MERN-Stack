import React from "react";
import "./LandingPage.css";
import { useNavigate } from "react-router-dom";
import heroImg from "../assets/learning-team.png";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="hero-section">
        <div className="hero-text">
          <h1>Empower Your Future with SkillForge</h1>
          <p>
            Upskill yourself through expert-guided courses designed to build
            confidence and creativity. Learn. Create. Shine.
          </p>
          <div className="hero-buttons">
            <button onClick={() => navigate("/courses")} className="btn-filled">
              Explore Courses
            </button>
            <button
              onClick={() => navigate("/community")}
              className="btn-outline"
            >
              Join Community
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src={heroImg}alt="Learning Illustration"
          />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
