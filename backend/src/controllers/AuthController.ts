import { Request, Response } from "express";
import { pool } from "../config/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AuthRequest } from "../middleware/auth.middleware";
import { sendStatusEmail } from "../utils/emailService";

// ------------------ REGISTER ------------------
export const register = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  try {
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password too short (min 6 chars)" });
    }

    const existingUser = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Default role is 'user'. You can manually change a user to 'admin' in the DB.
    await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4)",
      [name, email, hashedPassword, "user"]
    );

    return res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};

// ------------------ LOGIN ------------------
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const userQuery = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    const user = userQuery.rows[0];

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: "Wrong password" });
    }

    // Include EMAIL in the JWT payload so middleware can catch it
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      token,
      success: true,
      role: user.role,
      email: user.email,
      id: user.id,
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// ------------------ CREATE ISSUE ------------------
// Replace the start of your createIssue function with this:
export const createIssue = async (req: AuthRequest, res: Response) => {
  try {
    // We capture both names just in case the frontend sends one or the other
    const { title, description, category, location, priority, severity } = req.body;
    
    // Use priorityValue to handle the mismatch
    const priorityValue = priority || severity || "Medium"; 

    const user_id = req.user?.id;
    const user_email = req.user?.email;
    const image_url = req.file?.path || null;

    const result = await pool.query(
      `INSERT INTO issues 
        (title, description, category, location, priority, status, user_id, user_email, image_url, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW())
       RETURNING *`,
      [title, description, category, location || null, priorityValue, "Pending", user_id || null, user_email || null, image_url]
    );
    // ... rest of code

    return res.status(201).json({
      message: "Issue created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Create Issue Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ------------------ UPDATE ISSUE STATUS + EMAIL TRIGGER ------------------
export const updateIssueStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ["Pending", "In Progress", "On Hold", "Resolved"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const result = await pool.query(
      "UPDATE issues SET status = $1 WHERE id = $2 RETURNING *",
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Issue not found" });
    }

    const updatedIssue = result.rows[0];

    // 📧 TRIGGER EMAIL: Automatically notify user if their email is in the record
    if (updatedIssue.user_email) {
      try {
        await sendStatusEmail(updatedIssue.user_email, updatedIssue.title, status);
        console.log(`Notification sent to ${updatedIssue.user_email}`);
      } catch (mailErr) {
        console.error("Mail service failed, but DB updated:", mailErr);
      }
    }

    return res.status(200).json({
      message: "Status updated successfully",
      data: updatedIssue,
    });
  } catch (error) {
    console.error("Update Status Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ------------------ GET ISSUES (Filtered by Role) ------------------
export const getIssues = async (req: AuthRequest, res: Response) => {
  try {
    const role = req.user?.role;
    const user_id = req.user?.id;

    let result;
    // Admins or Department staff see all issues. Residents see only theirs.
    if (role === "admin" || role === "dept") {
      result = await pool.query("SELECT * FROM issues ORDER BY created_at DESC");
    } else {
      result = await pool.query(
        "SELECT * FROM issues WHERE user_id = $1 ORDER BY created_at DESC",
        [user_id]
      );
    }

    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("Get Issues Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ------------------ DELETE ISSUE (Admin only) ------------------
export const deleteIssue = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    if (req.user?.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    const result = await pool.query("DELETE FROM issues WHERE id = $1 RETURNING *", [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: "Issue not found" });

    return res.status(200).json({ message: "Issue deleted successfully" });
  } catch (error) {
    console.error("Delete Issue Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ------------------ GET SINGLE ISSUE ------------------
export const getIssueById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM issues WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: "Issue not found" });
    return res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Get Issue Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};


// ------------------ VOTE ISSUE ------------------
export const voteIssue = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    
    // Increment the votes column for the specific issue ID
    const result = await pool.query(
      "UPDATE issues SET votes = votes + 1 WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Issue not found" });
    }

    return res.status(200).json({
      message: "Vote recorded successfully",
      votes: result.rows[0].votes,
    });
  } catch (error) {
    console.error("Vote Error:", error);
    return res.status(500).json({ message: "Server error during voting" });
  }
};

// ------------------ ASSIGN ISSUE (Admin Only) ------------------
export const assignIssue = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { department } = req.body; // e.g., "Water Dept", "Electricity Board"

    if (!department) {
      return res.status(400).json({ message: "Department name is required" });
    }

    const result = await pool.query(
      "UPDATE issues SET department = $1 WHERE id = $2 RETURNING *",
      [department, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Issue not found" });
    }

    return res.status(200).json({
      message: `Issue assigned to ${department}`,
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Assign Error:", error);
    return res.status(500).json({ message: "Server error during assignment" });
  }
};