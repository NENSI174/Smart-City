import express from "express";
import cors from "cors";

import healthRoutes from "./routes/health.routes";
import issueRoutes from "./routes/issue.routes";
import authRoutes from "./routes/auth.routes";


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/health", healthRoutes);
app.use("/api/issues", issueRoutes);
app.use("/api/auth", authRoutes);

// Default route
app.get("/", (req, res) => {
  res.json({
    message: "City Issue Tracker API is running ",
  });
});



// Global error middleware (professional)
app.use((err: any, req: any, res: any, next: any) => {
  console.error("Global error:", err);
  res.status(500).json({
    message: "Internal Server Error",
  });
});

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

export default app;
