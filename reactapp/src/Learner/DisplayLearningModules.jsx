import React, { useEffect, useState } from "react";
import api from "../apiconfig";
import "./DisplayLearningModules.css";

const DisplayLearningModules = () => {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchModules = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user?._id) return;

        const res = await api.get("/modules/all"); // fetch all modules
        setModules(res.data.modules || []);
      } catch (err) {
        console.error("Error fetching modules:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchModules();
  }, []);

  if (loading) return <p>Loading modules...</p>;

  return (
    <div className="modules-grid-container">
      {modules.length === 0 ? (
        <p>No modules available.</p>
      ) : (
        modules.map((mod) => (
          <div key={mod._id} className="module-card">
            <div className="module-image">
              <img
                src={mod.image || "https://via.placeholder.com/300x150"}
                alt={mod.title}
              />
            </div>
            <div className="module-content">
              <h3>{mod.title}</h3>
              <p className="module-author">{mod.mentorName || "Mentor Name"}</p>
              <div className="module-info">
                <span className="rating">⭐ {mod.rating || 4.5}</span>
                <span className="reviews">{mod.reviews || 0} ratings</span>
              </div>
              <p className="module-price">₹{mod.price || 0}</p>
            </div>
            <button className="view-btn">View Info</button>
          </div>
        ))
      )}
    </div>
  );
};

export default DisplayLearningModules;
