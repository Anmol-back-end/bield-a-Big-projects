
import mongoose from "mongoose";
import dns from "node:dns";

import { DB_NAME } from "../constants.js";

// DNS configuration for local development
dns.setServers(["8.8.8.8", "1.1.1.1"]);

export const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(
            process.env.MONGODB_URI,
            {
                dbName: DB_NAME,
                serverSelectionTimeoutMS: 10000,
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
