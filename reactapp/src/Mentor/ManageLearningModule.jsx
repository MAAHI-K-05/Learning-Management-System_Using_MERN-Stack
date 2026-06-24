import React, { useEffect, useState } from "react";
import api from "../apiconfig";
import { useNavigate } from "react-router-dom";
import "./ManageLearningModule.css";

const ManageLearningModule = () => {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchModules = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?._id) return;
      const res = await api.post("/modules/getByUserId", { userid: user._id });
      setModules(res.data.modules || []);
    } catch (error) {
      console.error("Error fetching modules:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchModules();
  }, []);

  // 🧾 Handle Edit
  const handleEdit = (moduleId) => {
    navigate(`/mentor/edit-module/${moduleId}`);
  };

  // 🗑️ Handle Delete
  const handleDelete = async (moduleId) => {
    if (!window.confirm("Are you sure you want to delete this module?")) return;

    try {
      await api.delete(`/modules/${moduleId}`);
      setModules((prev) => prev.filter((m) => m._id !== moduleId));
      alert("Module deleted successfully!");
    } catch (error) {
      console.error("Error deleting module:", error);
      alert("Failed to delete module.");
    }
  };

  if (loading) return <p>Loading your modules...</p>;

  return (
    <div className="manage-module-container">
      <h2>Your Created Modules</h2>
      {modules.length === 0 ? (
        <p>No modules created yet.</p>
      ) : (
        <div className="module-list">
          {modules.map((mod) => (
            <div key={mod._id} className="module-card">
              <h3>{mod.title}</h3>
              <p>Category: {mod.category}</p>
              <p>Difficulty: {mod.difficulty}</p>
              <p>Duration: {mod.durationInHours} hours</p>
              <div className="action-btns">
                <button
                  className="btn-edit"
                  onClick={() => handleEdit(mod._id)}
                >
                  ✏️ Edit
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(mod._id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageLearningModule;
