import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    department: {
        type: String,
        required: true,
    },
    firstName: {
        type: String,
        required: true,
        trim: true,
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
    },
    phone: {
        type: String,
        default: "",
    },
    position: {
        type: String,
        required: true,
    },
    basicSalary: {
        type: Number,
        required: true,
    },
    allowances: {
        type: Number,
        default: 0,
    },
    deductions: {
        type: Number,
        default: 0,
    },
    employmentStatus: {
        type: String,
        enum: ["ACTIVE", "INACTIVE", "TERMINATED"],
        default: "ACTIVE",
    },
    joinDate: {
        type: Date,
        default: Date.now,
    },
    image: {
        type: String,
        default: null,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
    bio: {
        type: String,
        default: "",
    },
}, { timestamps: true, toJSON: { virtuals: true } });

const Employee = mongoose.model("Employee", employeeSchema);
export default Employee;
