import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import DisplayLearningModules from "./Learner/DisplayLearningModules";
import EnrolledModules from "./Learner/EnrolledModules";
import CompletedModules from "./Learner/CompletedModules";
import CreateLearningModule from "./Mentor/CreateLearningModule";
import ManageLearningModule from "./Mentor/ManageLearningModule";
import Login from "./Components/Login"; 
import Register from "./Components/Register";
import LandingPage from "./Components/LandingPage";
import Navbar from "./Components/Navbar";
import ErrorPage from "./Components/ErrorPage";
import MentorDashboard from "./Dashboards/MentorDashboard";
import LearnerDashboard from "./Dashboards/LearnerDashboard";
import PrivateRoute from "./Components/PrivateRoute";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>

        {/* 🌐 Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🧑‍🏫 Mentor Routes (Protected) */}
        <Route
          path="/mentor/dashboard"
          element={<PrivateRoute element={<MentorDashboard />} allowedRoles={["Mentor"]} />}
        />
        <Route
          path="/mentor/createmodule"
          element={<PrivateRoute element={<CreateLearningModule />} allowedRoles={["Mentor"]} />}
        />
        <Route
          path="/mentor/manage-modules"
          element={<PrivateRoute element={<ManageLearningModule />} allowedRoles={["Mentor"]} />}
        />

        {/* 🎓 Learner Routes (Protected) */}
        <Route
          path="/learner/dashboard"
          element={<PrivateRoute element={<LearnerDashboard />} allowedRoles={["Learner"]} />}
        />
        <Route
          path="/learner/module-catalog"
          element={<PrivateRoute element={<DisplayLearningModules />} allowedRoles={["Learner"]} />}
        />
        <Route
          path="/learner/enrolled-modules"
          element={<PrivateRoute element={<EnrolledModules />} allowedRoles={["Learner"]} />}
        />
        <Route
          path="/learner/completed-modules"
          element={<PrivateRoute element={<CompletedModules />} allowedRoles={["Learner"]} />}
        />

        {/* ⚠️ Error / Fallback */}
        <Route path="/error" element={<ErrorPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
