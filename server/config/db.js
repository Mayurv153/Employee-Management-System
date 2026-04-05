import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongoServer;

const connectDB = async () => {
    try {
        // Try local MongoDB first
        if (process.env.MONGODB_URI && !process.env.MONGODB_URI.includes("localhost")) {
            await mongoose.connect(process.env.MONGODB_URI);
            console.log("MongoDB Connected (Atlas/Remote)");
            return;
        }

        // Try local MongoDB
        try {
            await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/ems", {
                serverSelectionTimeoutMS: 3000,
            });
            console.log("MongoDB Connected (Local)");
            return;
        } catch (localErr) {
            console.log("Local MongoDB not available, starting in-memory server...");
        }

        // Fallback to in-memory MongoDB
        mongoServer = await MongoMemoryServer.create();
        const uri = mongoServer.getUri();
        await mongoose.connect(uri);
        console.log("MongoDB Connected (In-Memory) - Data will be lost on restart");

    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
        process.exit(1);
    }
};

export default connectDB;
