import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../apiconfig";
import "./CreateLearningModule.css";

const CreateLearningModule = () => {
  const [moduleData, setModuleData] = useState({
    title: "",
    category: "",
    difficulty: "",
    durationInHours: "",
    format: "",
    description: "",
    price: "",
  });
  const [resourceInput, setResourceInput] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setModuleData({ ...moduleData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => setImage(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please log in first!");
      return;
    }

    const formData = new FormData();
    Object.entries(moduleData).forEach(([key, value]) =>
      formData.append(key, value)
    );
    formData.append("userid", user._id);

    const resources = resourceInput
      .split(",")
      .map((r) => r.trim())
      .filter(Boolean);
    formData.append("resources", JSON.stringify(resources));
    if (image) formData.append("image", image);

    try {
      setLoading(true);
      const res = await api.post("/modules/add", formData);
      alert("✅ Module created successfully!");
      console.log(res.data);
      setLoading(false);

      // ✅ Redirect back to Mentor Dashboard and trigger refresh
      navigate("/mentor/dashboard", { state: { refresh: true } });
    } catch (err) {
      console.error(err);
      alert("❌ Error creating module!");
      setLoading(false);
    }
  };

  return (
    <div className="create-module-page">
      <div className="module-banner">
        <h1>📘 Build Your Own Learning Journey</h1>
        <p>Empower learners with your knowledge — create your module below!</p>
      </div>

      <div className="create-module-container">
        <div className="module-form-wrapper">
          <h2>
            <span style={{ color: "#f9b234" }}>Create</span> New Learning Module
          </h2>

          <form onSubmit={handleSubmit} className="module-form">
            {[
              { label: "Title", name: "title", type: "text" },
              { label: "Category", name: "category", type: "text" },
              { label: "Difficulty", name: "difficulty", type: "text" },
              { label: "Duration (Hours)", name: "durationInHours", type: "number" },
              { label: "Format", name: "format", type: "text" },
              { label: "Price (₹)", name: "price", type: "number" },
            ].map((f) => (
              <div key={f.name} className="form-group">
                <label>{f.label}:</label>
                <input
                  type={f.type}
                  name={f.name}
                  value={moduleData[f.name]}
                  onChange={handleChange}
                  required
                />
              </div>
            ))}

            <div className="form-group">
              <label>Description:</label>
              <textarea
                name="description"
                value={moduleData.description}
                onChange={handleChange}
                placeholder="Brief course summary..."
                required
              />
            </div>

            <div className="form-group">
              <label>Resources (comma separated):</label>
              <input
                type="text"
                value={resourceInput}
                onChange={(e) => setResourceInput(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Upload Image:</label>
              <input type="file" onChange={handleFileChange} />
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Creating..." : "Create Module"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateLearningModule;
