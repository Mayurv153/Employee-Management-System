import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";

// Check-in (Employee)
export const checkIn = async (req, res) => {
    try {
        const employee = await Employee.findOne({ userId: req.user._id });
        if (!employee) {
            return res.status(404).json({ success: false, message: "Employee not found" });
        }

        // Check if already checked in today
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const existingAttendance = await Attendance.findOne({
            employeeId: employee._id,
            date: { $gte: today, $lt: tomorrow },
        });

        if (existingAttendance) {
            return res.status(400).json({ success: false, message: "Already checked in today" });
        }

        const attendance = await Attendance.create({
            employeeId: employee._id,
            date: today,
            checkIn: new Date(),
            status: "PRESENT",
        });

        return res.status(201).json({ success: true, attendance });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Check-out (Employee)
export const checkOut = async (req, res) => {
    try {
        const employee = await Employee.findOne({ userId: req.user._id });
        if (!employee) {
            return res.status(404).json({ success: false, message: "Employee not found" });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const attendance = await Attendance.findOne({
            employeeId: employee._id,
            date: { $gte: today, $lt: tomorrow },
            checkOut: null,
        });

        if (!attendance) {
            return res.status(400).json({ success: false, message: "No active check-in found" });
        }

        attendance.checkOut = new Date();

        // Calculate working hours
        const diffMs = attendance.checkOut - attendance.checkIn;
        const diffHours = diffMs / (1000 * 60 * 60);
        attendance.workingHours = Math.round(diffHours * 100) / 100;

        // Determine day type
        if (diffHours >= 7) {
            attendance.dayType = "Full Day";
        } else if (diffHours >= 5) {
            attendance.dayType = "Three Quarter Day";
        } else if (diffHours >= 3) {
            attendance.dayType = "Half Day";
        } else {
            attendance.dayType = "Short Day";
        }

        await attendance.save();

        return res.json({ success: true, attendance });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Get my attendance (Employee)
export const getMyAttendance = async (req, res) => {
    try {
        const employee = await Employee.findOne({ userId: req.user._id });
        if (!employee) {
            return res.status(404).json({ success: false, message: "Employee not found" });
        }

        const attendance = await Attendance.find({ employeeId: employee._id })
            .sort({ date: -1 });

        return res.json({ success: true, attendance });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Get all attendance (Admin)
export const getAllAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find()
            .populate({
                path: "employeeId",
                select: "firstName lastName department position email",
            })
            .sort({ date: -1 });

        const attendanceWithEmployee = attendance.map((record) => ({
            ...record.toObject(),
            employee: record.employeeId,
        }));

        return res.json({ success: true, attendance: attendanceWithEmployee });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Get today's attendance count (Admin dashboard)
export const getTodayAttendance = async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const count = await Attendance.countDocuments({
            date: { $gte: today, $lt: tomorrow },
        });

        return res.json({ success: true, count });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Get today's check-in status (Employee)
export const getTodayStatus = async (req, res) => {
    try {
        const employee = await Employee.findOne({ userId: req.user._id });
        if (!employee) {
            return res.status(404).json({ success: false, message: "Employee not found" });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const attendance = await Attendance.findOne({
            employeeId: employee._id,
            date: { $gte: today, $lt: tomorrow },
        });

        return res.json({ success: true, attendance });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
