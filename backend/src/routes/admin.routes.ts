// src/routes/admin.routes.ts
import { Router, Request, Response } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { isAdmin } from "../middleware/auth.middleware";
import { pool } from "../config/db";

const router = Router();

// GET all feedback (admin only)
router.get("/feedback", authMiddleware, isAdmin, async (req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM feedback ORDER BY id DESC");
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Failed to fetch feedback:", err);
    res.status(500).json({ message: "Failed to fetch feedback" });
  }
});

// GET all issues (admin only)
router.get("/issues", authMiddleware, isAdmin, async (req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM issues ORDER BY id DESC");
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Failed to fetch issues:", err);
    res.status(500).json({ message: "Failed to fetch issues" });
  }
});

export default router;