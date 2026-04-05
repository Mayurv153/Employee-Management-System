import express from "express";
import { createPayslip, getAllPayslips, getMyPayslips, getLatestPayslip } from "../controllers/payslipController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// Employee routes
router.get("/my-payslips", protect, getMyPayslips);
router.get("/latest", protect, getLatestPayslip);

// Admin routes
router.post("/create", protect, adminOnly, createPayslip);
router.get("/all", protect, adminOnly, getAllPayslips);

export default router;
