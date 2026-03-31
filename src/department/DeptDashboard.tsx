import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Stack,
  Select,
  MenuItem,
  Container,
  IconButton,
  TextField,
  CircularProgress,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import IssueTable from "./components/IssueTable";
import { Issue } from "../components/types/issue";
import LogoutButton from "../components/LogoutButton";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

type IssueStatus = "" | "Pending" | "In Progress" | "On Hold" | "Resolved";

const DepartmentDashboard: React.FC = () => {
  const navigate = useNavigate();

  const [issues, setIssues] = useState<Issue[]>([]);
  const [status, setStatus] = useState<IssueStatus>("");
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const bgImage =
    "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1920";

  const fetchIssues = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${BASE_URL}/api/issues`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      if (!res.ok) throw new Error("Failed to fetch issues");

      const data: Issue[] = await res.json();
      setIssues(data);
    } catch (error) {
      console.error("Fetch issues error:", error);
      setIssues([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  const filteredIssues = issues.filter((issue) => {
    if (status && issue.status !== status) return false;
    if (category && issue.category !== category) return false;
    if (search && !issue.title.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  const countByStatus = (s: IssueStatus) =>
    s ? issues.filter((i) => i.status === s).length : issues.length;

  const handleStatusChange = async (id: number, newStatus: IssueStatus) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${BASE_URL}/api/issues/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        alert("Error from server: " + (errorData.message || "Update failed"));
        return;
      }

      setIssues((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: newStatus } : i))
      );
    } catch (error) {
      console.error("Status update error:", error);
      alert("Network error: Cannot connect to server");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: `linear-gradient(rgba(15,23,42,0.9), rgba(15,23,42,0.9)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        py: 8,
        position: "relative",
      }}
    >
      <IconButton
        onClick={() => navigate(-1)}
        sx={{
          position: "absolute",
          top: 20,
          left: 20,
          bgcolor: "white",
          color: "#1976d2",
          boxShadow: 2,
          "&:hover": { bgcolor: "#f0f7ff", transform: "scale(1.05)" },
        }}
      >
        <ArrowBackIcon />
      </IconButton>

      <Box sx={{ position: "absolute", top: 20, right: 20, zIndex: 1000 }}>
        <LogoutButton />
      </Box>

      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={900} mb={4} sx={{ color: "#38bdf8" }}>
          Department <span style={{ color: "white" }}>Dashboard</span>
        </Typography>

        <TextField
          placeholder="Search issue title..."
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ mb: 3, bgcolor: "white", borderRadius: 2 }}
        />

        <Stack direction="row" spacing={2} mb={3}>
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value as IssueStatus)}
            displayEmpty
            sx={{ bgcolor: "white", minWidth: 180 }}
          >
            <MenuItem value="">All Status</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="In Progress">In Progress</MenuItem>
            <MenuItem value="On Hold">On Hold</MenuItem>
            <MenuItem value="Resolved">Resolved</MenuItem>
          </Select>

          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            displayEmpty
            sx={{ bgcolor: "white", minWidth: 180 }}
          >
            <MenuItem value="">All Categories</MenuItem>
            <MenuItem value="Roads">Road</MenuItem>
            <MenuItem value="Water">Water</MenuItem>
            <MenuItem value="Electricity">Electricity</MenuItem>
            <MenuItem value="Garbage">Garbage</MenuItem>
            <MenuItem value="Drainage">Drainage</MenuItem>
            <MenuItem value="Traffic">Traffic</MenuItem>
            <MenuItem value="Other">Other</MenuItem>
          </Select>
        </Stack>

        {/* Counter Stats Section */}
        <Stack direction="row" spacing={3} mb={3} flexWrap="wrap">
          <Typography color="white" fontWeight="bold">Total: {countByStatus("")}</Typography>
          <Typography color="#facc15" fontWeight="bold">Pending: {countByStatus("Pending")}</Typography>
          <Typography color="#38bdf8" fontWeight="bold">Progress: {countByStatus("In Progress")}</Typography>
          <Typography color="#fb923c" fontWeight="bold">On Hold: {countByStatus("On Hold")}</Typography>
          <Typography color="#4ade80" fontWeight="bold">Resolved: {countByStatus("Resolved")}</Typography>
        </Stack>

        <Paper sx={{ borderRadius: 4, p: 2, bgcolor: "white" }}>
          {loading ? (
            <Box display="flex" justifyContent="center" py={4}>
              <CircularProgress />
            </Box>
          ) : filteredIssues.length === 0 ? (
            <Typography textAlign="center" py={3}>
              No issues found.
            </Typography>
          ) : (
            <IssueTable
              issues={filteredIssues}
              onStatusChange={handleStatusChange}
            />
          )}
        </Paper>
      </Container>
    </Box>
  );
};

export default DepartmentDashboard;