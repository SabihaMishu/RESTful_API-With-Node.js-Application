const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const checkAuth = require("../middleware/check_auth");
const productController = require("../controllers/productController");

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
router.get("/", productController.getAllProducts);
router.post(
  "/",
  checkAuth,
  upload.single("productImage"),
  productController.createProduct,
);
router.get("/:productId", checkAuth, productController.getProductById);
router.patch("/:productId", checkAuth, productController.updateProduct);
router.delete("/:productId", checkAuth, productController.deleteProduct);

module.exports = router;
