import React, { useEffect, useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../apiconfig";
import MentorStats from "./MentorStats";
import MentorModulesList from "../Dashboards/MentorModulesList";
import "./MentorDashboard.css";

const MentorDashboard = () => {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Wrap in useCallback
  const fetchModules = useCallback(async () => {
    try {
      const res = await api.get(`/modules/mentor/${user._id}`);
      setModules(res.data.modules || []);
    } catch (err) {
      console.error("Error fetching mentor modules:", err);
    } finally {
      setLoading(false);
    }
  }, [user?._id]);

  // ✅ useEffect now safe to include fetchModules
  useEffect(() => {
    if (user?._id) fetchModules();
  }, [user?._id, fetchModules]);

  useEffect(() => {
    if (location.state?.refresh) {
      fetchModules();
      window.history.replaceState({}, document.title);
    }
  }, [location.state, fetchModules]);

  if (loading) return <p className="loading-text">Loading your dashboard...</p>;

  return (
    <div className="page-container">
      <div className="mentor-dashboard">
        <div className="dashboard-header">
          <h2>👋 Welcome, {user.firstName || "Mentor"}!</h2>
          <p className="subtitle">
            Manage your modules, track progress, and inspire learners.
          </p>
        </div>

        <div className="mentor-stats">
          <MentorStats modules={modules} />
        </div>

        <div className="modules-header">
          <h3>📘 Your Modules</h3>
          <div className="action-buttons">
            <button
              className="btn-create"
              onClick={() => navigate("/mentor/createmodule")}
            >
              + Create Module
            </button>
            <button
              className="btn-manage"
              onClick={() => navigate("/mentor/manage-modules")}
            >
              ⚙️ Manage Modules
            </button>
          </div>
        </div>

        <MentorModulesList modules={modules} setModules={setModules} />
      </div>
    </div>
  );
};

export default MentorDashboard;
