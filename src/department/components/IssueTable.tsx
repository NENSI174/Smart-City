import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Select,
  MenuItem,
  Typography,
  Chip,
  Box,
} from "@mui/material";
import { Issue } from "../../components/types/issue";

type IssueStatus = "Pending" | "In Progress" | "On Hold" | "Resolved";

interface Props {
  issues: Issue[];
  onStatusChange?: (id: number, newStatus: IssueStatus) => void;
}

const IssueTable: React.FC<Props> = ({ issues, onStatusChange }) => {

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":     return "warning";
      case "In Progress": return "info";
      case "On Hold":     return "default";
      case "Resolved":    return "success";
      default:            return "default";
    }
  };

  const getPriorityStyle = (priority: string) => {
    const level = priority?.toLowerCase() || "medium";
    switch (level) {
      case "high":   return { bgcolor: "#fee2e2", color: "#991b1b", border: "1px solid #fecaca" };
      case "medium": return { bgcolor: "#fef3c7", color: "#92400e", border: "1px solid #fde68a" };
      case "low":    return { bgcolor: "#d1fae5", color: "#065f46", border: "1px solid #a7f3d0" };
      default:       return { bgcolor: "#f1f5f9", color: "#475569", border: "1px solid #e2e8f0" };
    }
  };

  return (
    <Box sx={{ width: '100%', overflowX: 'auto', borderRadius: 2, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
      <Table>
        <TableHead>
          <TableRow sx={{ bgcolor: "#f8fafc" }}>
            <TableCell sx={{ fontWeight: "bold" }}>ID</TableCell>
            {/* 🗑️ Image Header Removed */}
            <TableCell sx={{ fontWeight: "bold" }}>Title</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Category</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Priority</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Date</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {issues.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center">
                <Typography variant="body2" color="text.secondary" py={3}>No issues found.</Typography>
              </TableCell>
            </TableRow>
          ) : (
            issues.map((issue) => (
              <TableRow key={issue.id} hover>
                <TableCell sx={{ color: "#64748b", fontWeight: "bold" }}>#{issue.id}</TableCell>
                
                {/* 🗑️ Image Cell Removed */}

                <TableCell sx={{ fontWeight: "500" }}>{issue.title}</TableCell>

                <TableCell>
                  <Chip label={issue.category} size="small" variant="outlined" sx={{ borderRadius: 1 }} />
                </TableCell>

                <TableCell>
                  <Chip 
                    label={issue.priority || "Medium"} 
                    size="small" 
                    sx={{ 
                      ...getPriorityStyle(issue.priority || "Medium"), 
                      fontWeight: "bold", 
                      textTransform: "capitalize" 
                    }} 
                  />
                </TableCell>

                <TableCell>
                  {onStatusChange ? (
                    <Select 
                      value={issue.status || "Pending"} 
                      onChange={(e) => onStatusChange(issue.id, e.target.value as IssueStatus)} 
                      size="small" 
                      sx={{ minWidth: 130, fontSize: "0.875rem", borderRadius: 2, bgcolor: "#fff" }} 
                    >
                      <MenuItem value="Pending">Pending</MenuItem>
                      <MenuItem value="In Progress">In Progress</MenuItem>
                      <MenuItem value="On Hold">On Hold</MenuItem>
                      <MenuItem value="Resolved">Resolved</MenuItem>
                    </Select>
                  ) : (
                    <Chip label={issue.status} color={getStatusColor(issue.status) as any} size="small" />
                  )}
                </TableCell>

                <TableCell sx={{ whiteSpace: 'nowrap', color: "text.secondary", fontSize: "0.85rem" }}>
                  {issue.created_at ? new Date(issue.created_at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : "—"}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </Box>
  );
};

export default IssueTable;