const Enrollment = require('../models/enrollmentModel');
const LearningModule = require('../models/learningModuleModel');

exports.enrollCourse = async (req, res) => {
  try {
    const { userId, moduleId } = req.body;
    if (!userId || !moduleId) return res.status(400).json({ message: 'userId and moduleId required' });

    const already = await Enrollment.findOne({ userId, moduleId });
    if (already) return res.status(400).json({ message: 'Already enrolled' });

    // optional: check module exists
    const module = await LearningModule.findById(moduleId);
    if (!module) return res.status(404).json({ message: 'Module not found' });

    const enrollment = await Enrollment.create({ userId, moduleId });
    res.status(201).json({ message: 'Enrolled successfully', enrollment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUserEnrollments = async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ message: 'userId required' });
    const enrollments = await Enrollment.find({ userId }).populate('moduleId');
    res.json({ enrollments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProgress = async (req, res) => {
  try {
    const { enrollmentId, progress } = req.body;
    const updated = await Enrollment.findByIdAndUpdate(enrollmentId,
      { progress, status: progress >= 100 ? 'completed' : 'enrolled' }, { new: true });
    res.json({ message: 'Progress updated', updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
