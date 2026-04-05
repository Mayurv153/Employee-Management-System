import Employee from "../models/Employee.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

// Get all employees (Admin)
export const getAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find({ isDeleted: false })
            .populate("userId", "email role")
            .sort({ createdAt: -1 });

        const employeesWithUser = employees.map((emp) => ({
            ...emp.toObject(),
            user: { email: emp.userId?.email, role: emp.userId?.role },
        }));

        return res.json({ success: true, employees: employeesWithUser });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Get single employee
export const getEmployee = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id)
            .populate("userId", "email role");

        if (!employee) {
            return res.status(404).json({ success: false, message: "Employee not found" });
        }

        return res.json({
            success: true,
            employee: {
                ...employee.toObject(),
                user: { email: employee.userId?.email, role: employee.userId?.role },
            },
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Add new employee (Admin)
export const addEmployee = async (req, res) => {
    try {
        const { firstName, lastName, email, phone, department, position, basicSalary, allowances, deductions, joinDate, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "Email already registered" });
        }

        // Create user account
        const hashedPassword = await bcrypt.hash(password || "employee123", 10);
        const user = await User.create({
            email,
            password: hashedPassword,
            role: "EMPLOYEE",
        });

        // Create employee record
        const employee = await Employee.create({
            userId: user._id,
            firstName,
            lastName,
            email,
            phone,
            department,
            position,
            basicSalary: Number(basicSalary),
            allowances: Number(allowances) || 0,
            deductions: Number(deductions) || 0,
            joinDate: joinDate || Date.now(),
        });

        return res.status(201).json({ success: true, employee });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Update employee (Admin)
export const updateEmployee = async (req, res) => {
    try {
        const { firstName, lastName, phone, department, position, basicSalary, allowances, deductions, employmentStatus, bio } = req.body;

        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            { firstName, lastName, phone, department, position, basicSalary, allowances, deductions, employmentStatus, bio },
            { new: true }
        );

        if (!employee) {
            return res.status(404).json({ success: false, message: "Employee not found" });
        }

        return res.json({ success: true, employee });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Soft delete employee (Admin)
export const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            { isDeleted: true, employmentStatus: "TERMINATED" },
            { new: true }
        );

        if (!employee) {
            return res.status(404).json({ success: false, message: "Employee not found" });
        }

        return res.json({ success: true, message: "Employee deleted successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Update bio (Employee)
export const updateBio = async (req, res) => {
    try {
        const { bio } = req.body;
        const employee = await Employee.findOne({ userId: req.user._id });

        if (!employee) {
            return res.status(404).json({ success: false, message: "Employee not found" });
        }

        employee.bio = bio;
        await employee.save();

        return res.json({ success: true, employee });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Get my profile (Employee)
export const getMyProfile = async (req, res) => {
    try {
        const employee = await Employee.findOne({ userId: req.user._id })
            .populate("userId", "email role");

        if (!employee) {
            return res.status(404).json({ success: false, message: "Employee profile not found" });
        }

        return res.json({
            success: true,
            employee: {
                ...employee.toObject(),
                user: { email: employee.userId?.email, role: employee.userId?.role },
            },
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
