const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const checkAuth = require("../middleware/check_auth");
const orderController = require("../controllers/orderController");

const userController = require("../controllers/userController");

// SIGNUP
router.post("/signup", userController.signup);

// LOGIN
router.post("/login", userController.login);

module.exports = router;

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

// Routes
router.get("/", orderController.getAllOrders);
router.post(
  "/",
  checkAuth,
  upload.single("productImage"),
  orderController.createOrder,
);
router.get("/:orderId", checkAuth, orderController.getOrderById);
//router.patch("/:orderId", checkAuth, orderController.updateOrder);
router.delete("/:orderId", checkAuth, orderController.deleteOrder);

module.exports = router;
