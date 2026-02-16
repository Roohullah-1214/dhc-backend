const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  getProducts,
  getProductById,
  createProduct,
} = require("../controllers/productController");

router.get("/", protect, getProducts);
router.get("/:id", protect, getProductById);
router.post("/", protect, createProduct);

module.exports = router;
