import express from "express";
import { applyLeave, getMyLeaves, getAllLeaves, updateLeaveStatus, getPendingLeavesCount } from "../controllers/leaveController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// Employee routes
router.post("/apply", protect, applyLeave);
router.get("/my-leaves", protect, getMyLeaves);

// Admin routes
router.get("/all", protect, adminOnly, getAllLeaves);
router.put("/update-status/:id", protect, adminOnly, updateLeaveStatus);
router.get("/pending-count", protect, adminOnly, getPendingLeavesCount);

export default router;
