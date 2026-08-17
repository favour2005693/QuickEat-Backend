import mongoose from "mongoose";
import dotenv from "dotenv";

export const connectDB = async () => {
     try {
        await mongoose.connect(process.env.MONGODB_URI);        
        console.log("MongoDB Connected Successfully ");
     } catch (error) {
        console.error("Failed to connect MongoDB:", error.message);
        process.exit(1);
     }
}

export default connectDB;

