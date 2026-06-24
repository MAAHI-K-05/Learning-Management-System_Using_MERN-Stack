const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const { generateToken } = require('../authUtils'); // ✅ Correct import

// --------------------
// POST /user/signup
// --------------------
async function addUser(req, res) {
  try {
    const { firstName, lastName, mobileNumber, email, role, password } = req.body;

    // Check for duplicate email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      firstName,
      lastName,
      mobileNumber,
      email,
      role,
      password: hashedPassword
    });

    return res.status(200).json({ message: 'Success' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

// --------------------
// POST /user/login
// --------------------
async function getUserByUsernameAndPassword(req, res) {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(200).json({ message: 'Invalid Credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(200).json({ message: 'Invalid Credentials' });
    }

    // ✅ Generate token
    const token = generateToken(user._id);

    // Remove password before sending user data
    const { password: _, ...userWithoutPassword } = user.toObject();

    return res.status(200).json({
      message: 'Success',
      token,
      user: userWithoutPassword
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

// --------------------
// GET /user/getAllUsers
// --------------------
async function getAllUsers(req, res) {
  try {
    const users = await User.find().select('-password');
    return res.status(200).json({ users });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

module.exports = {
  addUser,
  getUserByUsernameAndPassword,
  getAllUsers
};
