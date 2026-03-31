import { Request, Response } from "express";

export class HealthController {
  public async checkHealth(req: Request, res: Response) {
    try {
      res.status(200).json({
        status: "OK",
        message: "Server is running 🚀",
      });
    } catch (error) {
      res.status(500).json({
        status: "ERROR",
      });
    }
  }
}
