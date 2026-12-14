import mongoose from "mongoose";
import dns from "node:dns";
import { DB_NAME } from "../constants.js";

export const connectDB = async () => {
    try {
        dns.setServers(["8.8.8.8"]);

        const connectionInstance = await mongoose.connect(
            `${process.env.MONGODB_URI}/${DB_NAME}`,
            {
                serverSelectionTimeoutMS: 30000,
            }
        );

        console.log(
            `MongoDB connected !! DB host: ${connectionInstance.connection.host}`
        );

    } catch (error) {
        console.log("MongoDB connection error:", error);
        process.exit(1);
    }
};