import { Request, Response } from "express";
import { pool } from "../config/db";
import { AuthRequest } from "../middleware/auth.middleware";
import { sendStatusEmail } from "../utils/emailService";

/* ================= 1. CREATE ISSUE ================= */
export const createIssue = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, location, priority, category } = req.body;
    const userId = req.user?.id;
    const userEmail = req.user?.email;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: User session not found" });
    }

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const query = `
      INSERT INTO issues (title, description, location, priority, category, image_url, user_id, user_email, status)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'Pending')
      RETURNING *;
    `;

    const values = [title, description, location, priority, category, imageUrl, userId, userEmail];
    const result = await pool.query(query, values);

    return res.status(201).json({
      success: true,
      message: "Issue reported successfully",
      data: result.rows[0]
    });
  } catch (error: any) {
    console.error("DATABASE ERROR:", error.message);
    return res.status(500).json({ 
      success: false, 
      message: "Failed to save issue",
      error: error.message 
    });
  }
};

/* ================= 2. UPDATE STATUS + HOLD REASON ================= */
export const updateIssueStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, hold_reason } = req.body; 

    // UPDATE query with hold_reason
    const result = await pool.query(
      "UPDATE issues SET status=$1, hold_reason=$2 WHERE id=$3 RETURNING *",
      [status, hold_reason || null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Issue not found" });
    }

    const updatedIssue = result.rows[0];

    // Email Notification
    if (updatedIssue.user_email) {
      try {
        const emailMsg = status === "On Hold" 
          ? `Status: On Hold. Reason: ${hold_reason}` 
          : `Status Updated to: ${status}`;
        
        await sendStatusEmail(updatedIssue.user_email, updatedIssue.title, emailMsg);
      } catch (err) {
        console.error("Email Error:", err);
      }
    }

    res.json({ success: true, message: "Status updated", issue: updatedIssue });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= 3. GET ISSUE BY ID (Important for Location/Hold Reason) ================= */
export const getIssueById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    // Explicitly selection with Aliases
    const query = `
      SELECT 
        id, 
        title, 
        description, 
        location, 
        category, 
        priority, 
        status, 
        hold_reason, 
        votes, 
        image_url AS image, 
        created_at AS date 
      FROM issues 
      WHERE id = $1
    `;
    
    const result = await pool.query(query, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Issue not found" });
    }

    // 💡 Terminal mein check karein: "LOG: { location: '...', hold_reason: '...' }"
    console.log("SENDING TO FRONTEND:", result.rows[0]);

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Fetch Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
/* ================= 4. ASSIGN DEPARTMENT ================= */
export const assignDepartment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { department } = req.body;

    const result = await pool.query(
      "UPDATE issues SET department=$1, status='In Progress' WHERE id=$2 RETURNING *",
      [department, id]
    );

    if (result.rows.length === 0) return res.status(404).json({ message: "Issue not found" });

    const updatedIssue = result.rows[0];
    if (updatedIssue.user_email) {
      await sendStatusEmail(updatedIssue.user_email, updatedIssue.title, `Assigned to ${department}`);
    }

    res.json({ message: `Assigned to ${department}`, data: updatedIssue });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= 5. ANALYTICS & OTHERS ================= */
export const getAnalytics = async (req: Request, res: Response) => {
  try {
    const categoryResult = await pool.query("SELECT category as name, COUNT(*) as value FROM issues GROUP BY category");
    const statusResult = await pool.query("SELECT status as name, COUNT(*) as count FROM issues GROUP BY status");
    res.json({ categories: categoryResult.rows, status: statusResult.rows });
  } catch (error) {
    res.status(500).json({ message: "Analytics failed" });
  }
};

export const getAllIssues = async (req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM issues ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) { res.status(500).json({ message: "Server error" }); }
};

export const voteIssue = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await pool.query("UPDATE issues SET votes = votes + 1 WHERE id=$1 RETURNING *", [id]);
    res.json({ message: "Vote added", issue: result.rows[0] });
  } catch (error) { res.status(500).json({ message: "Server error" }); }
};