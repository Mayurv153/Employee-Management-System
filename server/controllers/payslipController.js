import Payslip from "../models/Payslip.js";
import Employee from "../models/Employee.js";

// Create payslip (Admin)
export const createPayslip = async (req, res) => {
    try {
        const { employeeId, month, year, basicSalary, allowances, deductions } = req.body;

        // Check if payslip already exists for this month
        const existing = await Payslip.findOne({ employeeId, month, year });
        if (existing) {
            return res.status(400).json({ success: false, message: "Payslip already exists for this month" });
        }

        const netSalary = Number(basicSalary) + Number(allowances) - Number(deductions);

        const payslip = await Payslip.create({
            employeeId,
            month: Number(month),
            year: Number(year),
            basicSalary: Number(basicSalary),
            allowances: Number(allowances),
            deductions: Number(deductions),
            netSalary,
        });

        return res.status(201).json({ success: true, payslip });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Get all payslips (Admin)
export const getAllPayslips = async (req, res) => {
    try {
        const payslips = await Payslip.find()
            .populate({
                path: "employeeId",
                select: "firstName lastName department position email",
            })
            .sort({ year: -1, month: -1 });

        const payslipsWithEmployee = payslips.map((payslip) => ({
            ...payslip.toObject(),
            employee: payslip.employeeId,
        }));

        return res.json({ success: true, payslips: payslipsWithEmployee });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Get my payslips (Employee)
export const getMyPayslips = async (req, res) => {
    try {
        const employee = await Employee.findOne({ userId: req.user._id });
        if (!employee) {
            return res.status(404).json({ success: false, message: "Employee not found" });
        }

        const payslips = await Payslip.find({ employeeId: employee._id })
            .sort({ year: -1, month: -1 });

        return res.json({ success: true, payslips });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Get latest payslip (Employee dashboard)
export const getLatestPayslip = async (req, res) => {
    try {
        const employee = await Employee.findOne({ userId: req.user._id });
        if (!employee) {
            return res.status(404).json({ success: false, message: "Employee not found" });
        }

        const payslip = await Payslip.findOne({ employeeId: employee._id })
            .sort({ year: -1, month: -1 });

        return res.json({ success: true, payslip });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
