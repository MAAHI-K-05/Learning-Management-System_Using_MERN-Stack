const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "defaultsecret";


exports.generateToken = (userId) => {
  return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: "4d" });
};

// 🔹 Middleware for verifying token
exports.verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    console.log("Authorization header received:", authHeader);

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    console.log("Extracted token:", token);

    const decoded = jwt.verify(token, JWT_SECRET);
    console.log("Decoded token payload:", decoded);

    req.user = decoded;
    next();
  } catch (err) {
    console.log("Token verification error:", err.message);
    return res.status(401).json({ message: "Invalid token" });
  }
};
