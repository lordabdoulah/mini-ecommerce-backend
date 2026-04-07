// usersRoutes.js
const express = require("express");
const router = express.Router();
const { register, login , getuserprofile ,updateuserprofile , getallusers ,updateuserpass } = require("../controllers/usersController");
const { protect, isAdmin } = require("../Middlewares/authMiddleware")

router.post("/register", register)
router.post("/login", login)
router.get("/profile", protect, getuserprofile)
router.get("/users", protect, isAdmin, getallusers)
router.put("/profile", protect, updateuserprofile)
router.put("/change-password", protect, updateuserpass)

module.exports = router;