import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

//  Interface to include 'email'
export interface AuthRequest extends Request {
  user?: { 
    id: number; 
    role: string; 
    email: string; // 👈 Added email here
  };
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Invalid token format" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret") as any;

    // email from the decoded token to the request object
    req.user = {
      id: decoded.id,
      role: decoded.role,
      email: decoded.email, // 👈 Make sure your Login/Sign-up JWT includes 'email'
    };

    next();
  } catch (err) {
    console.error("JWT ERROR:", err);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

// Admin check remains the same but with safer typing
export const isAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role.toLowerCase() !== "admin") {
    return res.status(403).json({ message: "Access denied: Admin role required" });
  }
  next();
};