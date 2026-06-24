import React, { useEffect, useState } from "react";
import api from "../apiconfig";
import "./DisplayLearningModules.css";

const EnrolledModules = () => {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrolledModules = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user?._id) return;

        const res = await api.get(`/modules/enrolled/${user._id}`);
        setModules(res.data.modules || []);
      } catch (err) {
        console.error("Error fetching enrolled modules:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEnrolledModules();
  }, []);

  if (loading) return <p>Loading enrolled modules...</p>;

  return (
    <div className="catalog-container">
      <h2>Enrolled Modules</h2>
      {modules.length === 0 ? (
        <p>You haven't enrolled in any modules yet.</p>
      ) : (
        <table className="modules-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Difficulty</th>
              <th>Est. Completion (mins)</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {modules.map((mod) => (
              <tr key={mod._id}>
                <td>{mod.title}</td>
                <td>{mod.category}</td>
                <td>{mod.difficulty}</td>
                <td>{mod.estimatedCompletionTime || mod.durationinHours}</td>
                <td>
                  <button className="view-btn">View Info</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default EnrolledModules;
