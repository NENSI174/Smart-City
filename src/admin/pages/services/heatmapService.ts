// src/admin/services/heatmapService.ts

export type IssueStatus = "Reported" | "In Progress" | "Resolved";

export interface Issue {
  id: string;
  title: string;
  status: IssueStatus;
  latitude: number;
  longitude: number;
  area: string;
}

export const getAllIssues = (): Issue[] => {
  const data = localStorage.getItem("userIssues");
  if (!data) return [];

  return JSON.parse(data);
};
