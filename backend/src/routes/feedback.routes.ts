import { Router, Request, Response } from "express";
import { pool } from "../config/db"; // your DB connection

const router = Router();


// POST feedback
router.post("/", async (req: Request, res: Response) => {
  const { issueId, rating, satisfied, comment } = req.body;

  if (rating === null || rating === undefined) {
    return res.status(400).json({ message: "Please give rating" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO feedback (issue_id, rating, satisfied, comment, created_at) VALUES ($1,$2,$3,$4,NOW()) RETURNING *",
      [issueId || "general", rating, satisfied, comment || ""]
    );

    res.status(201).json({
      feedback: result.rows[0],
      message: "Feedback submitted successfully",
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET feedback (optional, for admin or per issue)
router.get("/", async (req: Request, res: Response) => {
  const { issueId } = req.query;
  try {
    let query = "SELECT * FROM feedback";
    const params: any[] = [];
    if (issueId) {
      query += " WHERE issue_id=$1";
      params.push(issueId);
    }
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;