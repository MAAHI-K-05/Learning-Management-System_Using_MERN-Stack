const express = require('express');
const router = express.Router();
const {
  addUser,
  getUserByUsernameAndPassword,
  getAllUsers
} = require('../controller/userController');
const { verifyToken } = require('../authUtils'); // ✅ fixed

// Public routes
router.post('/signup', addUser);
router.post('/login', getUserByUsernameAndPassword);

// Protected route
router.get('/getAllUsers', verifyToken, getAllUsers); // ✅ fixed

module.exports = router;
