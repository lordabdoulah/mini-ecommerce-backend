// productRoutes.js
const express = require("express");
const router = express.Router();
const { getProducts ,createProduct ,getProductById ,deleteProduct ,updateProduct} = require("../controllers/productController");
const { protect ,isAdmin} = require("../Middlewares/authMiddleware")
router.get("/", getProducts);
router.get("/:id", getProductById);
router.delete("/:id", protect, isAdmin, deleteProduct);
router.put("/:id", protect, isAdmin, updateProduct);
router.post("/", protect, isAdmin, createProduct)
module.exports = router;