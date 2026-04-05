import express from "express";
import { getAllEmployees, getEmployee, addEmployee, updateEmployee, deleteEmployee, updateBio, getMyProfile } from "../controllers/employeeController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// Admin routes
router.get("/all", protect, adminOnly, getAllEmployees);
router.get("/get/:id", protect, adminOnly, getEmployee);
router.post("/add", protect, adminOnly, addEmployee);
router.put("/update/:id", protect, adminOnly, updateEmployee);
router.delete("/delete/:id", protect, adminOnly, deleteEmployee);

// Employee routes
router.get("/my-profile", protect, getMyProfile);
router.put("/update-bio", protect, updateBio);

export default router;
