const express = require("express");
const router = express.Router();
const multer = require("multer");
const LearningModule = require("../models/learningModuleModel");

const {
  getAllModules,
  getEnrolledModules,
  getCompletedModules,
  addModule,
  getModuleById,
  updateModule,
  deleteModule,
  getModulesByUserId // ✅ added
} = require("../controller/learningModuleController");

// 🧩 Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// 🌐 Routes
router.get("/all", getAllModules);
router.get("/enrolled/:userId", getEnrolledModules);
router.get("/completed/:userId", getCompletedModules);

// ✅ Mentor-specific routes
router.get("/mentor/:userid", async (req, res) => {
  try {
    const modules = await LearningModule.find({ userid: req.params.userid });
    if (!modules.length)
      return res.status(200).json({ modules: [], message: "No modules found for this mentor" });
    res.status(200).json({ modules });
  } catch (error) {
    console.error("Error fetching mentor modules:", error);
    res.status(500).json({ message: error.message });
  }
});

// ✅ New route for ManageLearningModule.jsx
router.post("/getByUserId", getModulesByUserId);

// 🧩 CRUD operations
router.post("/add", upload.single("image"), addModule);
router.get("/:id", getModuleById);
router.put("/:id", updateModule);
router.delete("/:id", deleteModule);

module.exports = router;
