import { Request, Response } from "express";
import { IssueService } from "../services/issue.service";

export class IssueController {
  private issueService = new IssueService();

  public getIssues = async (req: Request, res: Response) => {
    const result = await this.issueService.getAllIssues();
    res.status(200).json(result);
  };

  public postIssue = async (req: Request, res: Response) => {
    const result = await this.issueService.createIssue(req.body);
    res.status(201).json(result);
  };
}