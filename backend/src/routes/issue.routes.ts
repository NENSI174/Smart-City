import { Issue } from './../../../src/components/types/issue';
import express from "express";
import { Router, Response } from "express";
import { pool } from "../config/db";
import { AuthRequest, authMiddleware } from "../middleware/auth.middleware";
import { allowRoles } from "../middleware/role.middleware";
import { upload } from "../middleware/upload.middleware";
// ✅ FIXED: Point this to AuthController where we wrote the functions!
import {
  createIssue,
  updateIssueStatus,
  voteIssue,
  assignDepartment
} from "../controllers/IssueController"; 

const router = Router();
router.patch("/:id/status", updateIssueStatus);
router.put(
  "/assign/:id",
  authMiddleware,
  allowRoles("admin"),
  assignDepartment
);
/* ================= GET ALL ISSUES ================= */
router.get("/", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const role = req.user?.role?.toLowerCase();

    let result;

    // Logic: Admin/Dept see everything, Users see only their own
    if (role === "admin" || role === "dept" || role === "department") {
      result = await pool.query("SELECT * FROM issues ORDER BY created_at DESC");
    } else {
      result = await pool.query(
        "SELECT * FROM issues WHERE user_id = $1 ORDER BY created_at DESC",
        [userId]
      );
    }
    res.json(result.rows);
  } catch (error) {
    console.error("GET ISSUES ERROR:", error);
    res.status(500).json({ message: "Failed to fetch issues" });
  }
});

/* ================= GET SINGLE ISSUE ================= */
router.get("/:id", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    const role = req.user?.role?.toLowerCase();

    const result = await pool.query("SELECT * FROM issues WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Issue not found" });
    }

    const issue = result.rows[0];

    // RBAC: Citizens can only view their own issues
    if (role === "user" || role === "citizen") {
      if (issue.user_id !== userId) {
        return res.status(403).json({ message: "Access denied" });
      }
    }
    res.json(issue);
  } catch (error) {
    console.error("GET ISSUE BY ID ERROR:", error);
    res.status(500).json({ message: "Failed to fetch issue" });
  }
});

/* ================= CREATE ISSUE ================= */
router.post(
  "/",
  authMiddleware,
  upload.single("image"), // Multer handles the file
  allowRoles("user", "citizen", "admin"),
  createIssue
);

/* ================= VOTE ISSUE ================= */
router.put(
  "/:id/vote",
  authMiddleware,
  allowRoles("citizen", "user"),
  voteIssue
);

/* ================= UPDATE STATUS ================= */
// This triggers the Nodemailer email we added in the controller!
router.put(
  "/:id/status",
  authMiddleware,
  allowRoles("admin", "department", "dept"), 
  updateIssueStatus
);

/* ================= ASSIGN ISSUE ================= */
router.put(
  "/assign/:id",
  authMiddleware,
  allowRoles("admin"),
  assignDepartment
);


/* ================= DELETE ISSUE ================= */
router.delete(
  "/:id",
  authMiddleware,
  allowRoles("admin"),
  async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    try {
      // ✅ Cascade deletion logic
      await pool.query("DELETE FROM votes WHERE issue_id = $1", [id]);
      await pool.query("DELETE FROM feedback WHERE issue_id = $1", [id]);
      const result = await pool.query("DELETE FROM issues WHERE id = $1 RETURNING *", [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: "Issue not found" });
      }

      res.json({ message: "Issue and related data deleted successfully" });
    } catch (error) {
      console.error("DELETE ERROR:", error);
      res.status(500).json({ message: "Failed to delete issue" });
    }
  }
);




export default router;