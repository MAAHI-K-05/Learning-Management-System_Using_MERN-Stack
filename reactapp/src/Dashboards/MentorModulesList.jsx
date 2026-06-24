import React, { useEffect, useState } from "react";
import "./MentorModulesList.css";

const MentorModulesList = ({ modules = [] }) => {
  const [allModules, setAllModules] = useState([]);

  useEffect(() => {
    if (modules.length > 0) {
      setAllModules(modules);
    } else {
      fetch("http://localhost:5000/api/modules/all")
        .then((res) => res.json())
        .then((data) => setAllModules(data.modules || []))
        .catch((err) => console.error(err));
    }
  }, [modules]);

  return (
    <div className="course-section">
      <h2 className="section-title">All Learning Modules</h2>

      {allModules.length === 0 ? (
        <p className="no-modules">No modules found.</p>
      ) : (
        <div className="course-row">
          {allModules.map((module) => (
            <div key={module._id} className="course-card">
              <div className="course-image-wrapper">
                <img
                  src={`http://localhost:5000/uploads/${module.thumbnail?.split("/").pop()}`}
                  alt={module.title}
                  className="course-image"
                  onError={(e) => (e.target.src = "/placeholder.png")}
                />
              </div>

              <div className="course-info">
                <h3 className="course-title">{module.title}</h3>
                <p className="course-category">{module.category}</p>

                <div className="course-meta">
                  <span>⭐ {module.difficulty || "Intermediate"}</span>
                  <span>🕒 {module.durationInHours || "—"} hrs</span>
                </div>

                <div className="course-footer">
                  <span className="course-price">₹{module.price || "—"}</span>
                  <span className="course-format">
                    {module.format || "Video"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MentorModulesList;
