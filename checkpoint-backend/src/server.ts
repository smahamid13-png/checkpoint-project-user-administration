import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js" ;
import userRoutes from "./routes/userRoutes.js";

console.log("📁 Starting server.ts...");
const app = express();
const PORT = 5000;
console.log("🚀 Connecting to MongoDB...");
connectDB();

app.use(cors());
app.use(express.json());
app.use("/users", userRoutes);


app.get("/", (_req, res) => {
    res.send("API is running...");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});