import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path"; 
import fs from "fs";    
import { pool } from "./config/db"; // ✅ No .js or .ts extension needed!

// Route Imports
import feedbackRoutes from "./routes/feedback.routes";
import issueRoutes from "./routes/issue.routes";
import adminRoutes from "./routes/admin.routes";
import authRoutes from "./routes/auth.routes";
import healthRoutes from "./routes/health.routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Stable Path Logic for your Images
// This points to the 'uploads' folder in your backend root
const uploadPath = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
    console.log("📁 Created 'uploads' folder");
}

app.use("/uploads", express.static(uploadPath));

app.use(cors({ origin: "*" }));
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/issues", issueRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/feedback", feedbackRoutes); 
app.use("/api/health", healthRoutes);

app.get("/", (_, res) => res.send("🚀 Smart City Backend is LIVE"));

const startServer = async () => {
    try {
        await pool.query("SELECT NOW()");
        console.log(" PostgreSQL Connected Successfully");
        app.listen(Number(PORT), "0.0.0.0", () => {
            console.log(`🚀 Server: http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error(" DB Connection Failed:", error);
        process.exit(1);
    }
};

startServer();