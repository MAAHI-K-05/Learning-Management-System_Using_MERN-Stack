const express = require('express');
const router = express.Router();
const { enrollCourse, getUserEnrollments, updateProgress } = require('../controller/enrollmentController');
const { verifyToken } = require('../authUtils');

// enroll — auth required
router.post('/enroll', verifyToken, enrollCourse);

// get my enrollments (protected)
router.post('/my-enrollments', verifyToken, getUserEnrollments);

// progress update — can be protected, here any authenticated user for simplicity
router.put('/update-progress', verifyToken, updateProgress);

module.exports = router;
