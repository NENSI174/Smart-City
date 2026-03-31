// controllers/adminController.ts
import { Request, Response } from "express";
// db.ts
import { Pool } from "pg";

const pool = new Pool({
  user: "your_user",
  host: "localhost",
  database: "your_db",
  password: "your_password",
  port: 5432,
});

export default pool; // your PostgreSQL pool

export const getAllFeedback = async (req: Request, res: Response) => {
  try {
    // Query all feedback
    const result = await pool.query("SELECT * FROM feedback");

    // Send rows as JSON
    res.status(200).json(result.rows);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch feedback" });
  }
};

export const getAllIssues = async (req: Request, res: Response) => {
    const result = await pool.query("SELECT * FROM issues ORDER BY id DESC");
    res.json({ issues: result.rows }); // key 'issues'
  };