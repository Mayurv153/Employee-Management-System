import express from "express";
import { checkIn, checkOut, getMyAttendance, getAllAttendance, getTodayAttendance, getTodayStatus } from "../controllers/attendanceController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// Employee routes
router.post("/check-in", protect, checkIn);
router.put("/check-out", protect, checkOut);
router.get("/my-attendance", protect, getMyAttendance);
router.get("/today-status", protect, getTodayStatus);

// Admin routes
router.get("/all", protect, adminOnly, getAllAttendance);
router.get("/today-count", protect, adminOnly, getTodayAttendance);

export default router;
