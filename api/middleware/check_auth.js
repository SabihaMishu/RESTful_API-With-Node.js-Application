const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    // 🔑 Get token from header
    const token = req.headers.authorization.split(" ")[1];
    
    // 🔐 Verify token
    const decoded = jwt.verify(token, process.env.JWT_KEY);
    
    // Save user data
    req.userData = decoded;

    next(); // move to next route
  } catch (err) {
    return res.status(401).json({
      message: "Auth failed",
    });
  }
};