import express, { Router } from "express";

import { authMiddleware, isAdmin } from "../middleware/auth.middleware"; 
import { getAllFeedback } from "../controllers/adminController";

const router: Router = express.Router();


router.get("/feedback", authMiddleware, isAdmin, getAllFeedback);

export default router;