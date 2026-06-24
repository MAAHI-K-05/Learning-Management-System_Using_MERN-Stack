const LearningModule = require('../models/learningModuleModel');
const Enrollment = require('../models/enrollmentModel');

// Get all modules
async function getAllModules(req, res) {
  try {
    const sortOrder = typeof req.query.sortOrder !== 'undefined'
      ? parseInt(req.query.sortOrder, 10)
      : 1;

    const modules = await LearningModule.find().sort({ estimatedCompletionTime: sortOrder });
    if (modules.length === 0) {
      return res.status(200).json({ message: "No modules found", modules: [] });
    }
    return res.status(200).json({ modules });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

// Get modules created by a specific mentor (POST)
async function getModulesByUserId(req, res) {
  try {
    const { userid } = req.body;
    const modules = await LearningModule.find({ userid });
    return res.status(200).json({ modules });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
}

// Get modules enrolled by a specific user
async function getEnrolledModules(req, res) {
  try {
    const userId = req.params.userId;
    const enrollments = await Enrollment.find({ userId }).populate("moduleId");
    const modules = enrollments.map(e => e.moduleId);
    return res.status(200).json({ modules });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

// Get completed modules of a user
async function getCompletedModules(req, res) {
  try {
    const userId = req.params.userId;
    const enrollments = await Enrollment.find({ userId, status: "completed" }).populate("moduleId");
    const modules = enrollments.map(e => e.moduleId);
    return res.status(200).json({ modules });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

// Add a learning module (supports image upload)
async function addModule(req, res) {
  try {
    const {
      title,
      category,
      difficulty,
      durationInHours,
      format,
      description,
      price,
      userid,
      resources
    } = req.body;

    const parsedResources = resources ? JSON.parse(resources) : [];

    const newModule = new LearningModule({
      title,
      category,
      difficulty,
      durationInHours,
      format,
      description,
      price,
      userid,
      resources: parsedResources,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : undefined
    });

    await newModule.save();
    return res.status(201).json({ message: "Module created successfully!", module: newModule });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
}

// Get a specific module by ID
async function getModuleById(req, res) {
  try {
    const module = await LearningModule.findById(req.params.id);
    if (!module) return res.status(404).json({ message: 'Learning module not found' });
    return res.status(200).json({ module });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

// Update a module
async function updateModule(req, res) {
  try {
    const updated = await LearningModule.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Learning module not found' });
    return res.status(200).json({ message: 'Learning Module Updated Successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

// Delete a module
async function deleteModule(req, res) {
  try {
    const deleted = await LearningModule.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Learning module not found' });
    return res.status(200).json({ message: 'Learning Module Deleted Successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

module.exports = {
  getAllModules,
  getEnrolledModules,
  getCompletedModules,
  addModule,
  getModuleById,
  updateModule,
  deleteModule,
  getModulesByUserId 
};
