require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('./routers/userRouter');
const learningModuleRoutes = require('./routers/learningModuleRouter');
const enrollmentRoutes = require('./routers/enrollmentRouter');
const { verifyToken } = require('./authUtils');

const app = express();

// ✅ CORS for frontend
app.use(cors({ origin: "http://localhost:3000", credentials: true }));

app.use(express.json());

const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));




// ✅ Routes
app.use('/api/users', userRoutes);
app.use('/api/modules', learningModuleRoutes);
app.use("/api/enrollments", enrollmentRoutes);

// ✅ Test route
app.get('/protected', verifyToken, (req, res) => {
  res.json({ message: 'You accessed a protected route!', user: req.user });
});

// ✅ MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
