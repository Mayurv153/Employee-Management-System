import express from "express";
import { registerAdmin, login, logout, getProfile, changePassword } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", registerAdmin);
router.post("/login", login);
router.post("/logout", protect, logout);
router.get("/profile", protect, getProfile);
router.put("/change-password", protect, changePassword);

export default router;
