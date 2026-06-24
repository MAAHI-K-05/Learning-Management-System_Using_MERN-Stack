import React, { useEffect, useState } from "react";
import api from "../apiconfig";
import "./DisplayLearningModules.css";

const CompletedModules = () => {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompletedModules = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user?._id) return;

        const res = await api.get(`/modules/completed/${user._id}`);
        setModules(res.data.modules || []);
      } catch (err) {
        console.error("Error fetching completed modules:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompletedModules();
  }, []);

  if (loading) return <p>Loading completed modules...</p>;

  return (
    <div className="catalog-container">
      <h2>Completed Modules</h2>
      {modules.length === 0 ? (
        <p>You haven't completed any modules yet.</p>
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

export default CompletedModules;
