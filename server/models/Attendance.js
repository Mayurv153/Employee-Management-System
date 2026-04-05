import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
    employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    checkIn: {
        type: Date,
        default: null,
    },
    checkOut: {
        type: Date,
        default: null,
    },
    status: {
        type: String,
        enum: ["PRESENT", "ABSENT", "HALF_DAY", "LATE"],
        default: "PRESENT",
    },
    workingHours: {
        type: Number,
        default: null,
    },
    dayType: {
        type: String,
        default: null,
    },
}, { timestamps: true });

const Attendance = mongoose.model("Attendance", attendanceSchema);
export default Attendance;
