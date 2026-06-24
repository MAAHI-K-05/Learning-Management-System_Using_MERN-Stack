import React from "react";

const MentorStats = ({ modules }) => {
  const totalModules = modules.length;
  const totalStudents = modules.reduce(
    (sum, mod) => sum + (mod.enrollments?.length || 0),
    0
  );

  return (
    <div className="mentor-stats">
      <div className="stat-card">
        <h3>{totalModules}</h3>
        <p>Modules Created</p>
      </div>
      <div className="stat-card">
        <h3>{totalStudents}</h3>
        <p>Total Enrollments</p>
      </div>
    </div>
  );
};

export default MentorStats;
