const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const checkAuth = require("../middleware/check_auth");
// ✅ FIX: correct variable name
const UserController = require("../controllers/userController");

// multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) =>
    cb(null, path.join(__dirname, "../../uploads")),
  filename: (req, file, cb) => {
    const safeDate = new Date().toISOString().replace(/:/g, "-");
    cb(null, safeDate + "-" + file.originalname);
  },
});
const fileFilter = (req, file, cb) => {
  if (["image/jpeg", "image/png", "image/jpg"].includes(file.mimetype))
    cb(null, true);
  else cb(null, false);
};
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 1024 * 1024 * 5 },
});


// ✅ ROUTES (ONLY USER RELATED)
router.post("/signup", UserController.signup);
router.post("/login", UserController.login);

module.exports = router;
