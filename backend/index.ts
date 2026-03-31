import express, { Application, Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { testConnection, pool } from "./src/config/db";

// Import Routes

import authRoutes from "./src/routes/auth.routes";
import issueRoutes from "./src/routes/issue.routes";

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5000;

// ✅ 1. Create Uploads Folder automatically
const uploadPath = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

// ✅ 2. CORS - Allow phone access and local dev
app.use(cors({
    origin: "*", // Allows your phone to connect via IP
    credentials: false 
}));

// ✅ 3. Body Parsers
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// ✅ 4. Serve Images
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// ✅ 5. Routes
app.use("/api/auth", authRoutes);
app.use("/api/issues", issueRoutes);

app.get("/", (req: Request, res: Response) => {
    res.json({ message: "Smart City API is running!" });
});

// ✅ 6. Start Server with DB Test
const start = async () => {
    try {
        await testConnection();
        // Listen on 0.0.0.0 to allow Network/Phone access
        app.listen(Number(PORT), "0.0.0.0", () => {
            console.log(`🚀 Server: http://localhost:${PORT}`);
            console.log(`📱 Phone: http://192.168.0.106:${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
    }
};

start();