cartRoutes.js
const express = require("express");
const router = express.Router();
const { protect, isAdmin } = require("../Middlewares/authMiddleware")
const {deleteAllProductOnCart ,getAllCarts ,getUserCart ,deleteProductOnCart ,updateProductOnCart} =require("../controllers/cartController")

router.get("/all", protect, isAdmin,getAllCarts);
router.get("/", protect,getUserCart);
router.delete("/", protect, deleteProductOnCart);
router.put("/", protect, updateProductOnCart);
router.delete("/clear", protect, deleteAllProductOnCart);
