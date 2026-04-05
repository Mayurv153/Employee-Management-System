import Leave from "../models/Leave.js";
import Employee from "../models/Employee.js";

// Apply for leave (Employee)
export const applyLeave = async (req, res) => {
    try {
        const { type, startDate, endDate, reason } = req.body;

        const employee = await Employee.findOne({ userId: req.user._id });
        if (!employee) {
            return res.status(404).json({ success: false, message: "Employee not found" });
        }

        const leave = await Leave.create({
            employeeId: employee._id,
            type,
            startDate,
            endDate,
            reason,
        });

        return res.status(201).json({ success: true, leave });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Get my leaves (Employee)
export const getMyLeaves = async (req, res) => {
    try {
        const employee = await Employee.findOne({ userId: req.user._id });
        if (!employee) {
            return res.status(404).json({ success: false, message: "Employee not found" });
        }

        const leaves = await Leave.find({ employeeId: employee._id })
            .sort({ createdAt: -1 });

        return res.json({ success: true, leaves });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Get all leaves (Admin)
export const getAllLeaves = async (req, res) => {
    try {
        const leaves = await Leave.find()
            .populate({
                path: "employeeId",
                select: "firstName lastName department position email",
            })
            .sort({ createdAt: -1 });

        const leavesWithEmployee = leaves.map((leave) => ({
            ...leave.toObject(),
            employee: leave.employeeId,
        }));

        return res.json({ success: true, leaves: leavesWithEmployee });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Update leave status (Admin - Approve/Reject)
export const updateLeaveStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["APPROVED", "REJECTED"].includes(status)) {
            return res.status(400).json({ success: false, message: "Invalid status" });
        }

        const leave = await Leave.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        ).populate({
            path: "employeeId",
            select: "firstName lastName department position email",
        });

        if (!leave) {
            return res.status(404).json({ success: false, message: "Leave not found" });
        }

        return res.json({
            success: true,
            leave: {
                ...leave.toObject(),
                employee: leave.employeeId,
            },
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Get pending leaves count (Admin dashboard)
export const getPendingLeavesCount = async (req, res) => {
    try {
        const count = await Leave.countDocuments({ status: "PENDING" });
        return res.json({ success: true, count });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
