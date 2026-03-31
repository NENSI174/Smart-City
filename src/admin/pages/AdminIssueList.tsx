import React, { useState, useEffect } from "react";
import {
  Box, Container, Typography, Paper, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow,
  Chip, IconButton, TextField, InputAdornment,
  Fade, Menu, MenuItem, Stack, Dialog, DialogTitle,
  DialogContent, DialogActions, Button, CircularProgress,
  Alert, Tooltip, FormControl, InputLabel, Select
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import FilterListIcon from "@mui/icons-material/FilterList"; // ✅ Added
import { useNavigate } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

interface Issue {
  id: string;
  category: string;
  description: string;
  status: string;
  created_at: string;
  title: string;
  holdReason?: string;
  priority?: string;
  location?: string;
}

const AdminIssueList: React.FC = () => {
  const navigate = useNavigate();
  const [issues, setIssues] = useState<Issue[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All"); // ✅ Added
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [openHoldDialog, setOpenHoldDialog] = useState(false);
  const [holdReasonInput, setHoldReasonInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const bgImage = "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1920";

  const fetchIssues = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${BASE_URL}/api/issues`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Connection to management server lost");
      const data = await res.json();
      setIssues(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchIssues(); }, []);

  const handleEditClick = (event: React.MouseEvent<HTMLElement>, id: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedId(id);
  };

  const handleStatusUpdate = async (id: string, newStatus: string, reason?: string) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${BASE_URL}/api/issues/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus, holdReason: reason || "" }),
      });

      if (!res.ok) throw new Error("Update failed on server");

      setIssues((prev) =>
        prev.map((issue) =>
          issue.id === id ? { ...issue, status: newStatus, holdReason: newStatus === "On Hold" ? reason : "" } : issue
        )
      );
    } catch (err: any) {
      setError(err.message);
    }
    setAnchorEl(null);
  };

  const handleMenuSelect = (status: string) => {
    if (status === "On Hold") setOpenHoldDialog(true);
    else handleStatusUpdate(selectedId!, status);
    setAnchorEl(null);
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Resolved":    return { bgcolor: "#dcfce7", color: "#15803d" };
      case "In Progress": return { bgcolor: "#fef9c3", color: "#a16207" };
      case "On Hold":     return { bgcolor: "#f3e8ff", color: "#7e22ce" };
      default:            return { bgcolor: "#fee2e2", color: "#b91c1c" };
    }
  };

  // ✅ Advanced Filtering Logic
  const filteredIssues = issues.filter((i) => {
    const matchesSearch = 
      i.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      String(i.id).includes(searchTerm);
    const matchesCategory = categoryFilter === "All" || i.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#0f172a", pb: 10 }}>
      {/* Header Section */}
      <Box sx={{ 
        height: "250px", 
        backgroundImage: `linear-gradient(to bottom, rgba(15,23,42,0.6), #0f172a), url(${bgImage})`,
        backgroundSize: "cover",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center"
      }}>
         <IconButton
          onClick={() => navigate(-1)}
          sx={{ position: "absolute", top: 30, left: 30, bgcolor: "white", "&:hover": { bgcolor: "#cbd5e1" } }}
        >
          <ArrowBackIcon color="primary" />
        </IconButton>
        <Typography variant="h3" fontWeight="900" color="white">
          Resolution <Box component="span" sx={{ color: "#38bdf8" }}>Center</Box>
        </Typography>
      </Box>

      <Container maxWidth="lg" sx={{ mt: -5 }}>
        <Fade in timeout={800}>
          <Box>
            {/* Search & Filter Bar */}
            <Paper sx={{ p: 2, mb: 4, borderRadius: 4, display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center" }}>
              <TextField
                sx={{ flexGrow: 1 }}
                variant="outlined"
                placeholder="Search by ID or Title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>,
                  sx: { borderRadius: 3 }
                }}
              />
              <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Category</InputLabel>
                <Select
                  value={categoryFilter}
                  label="Category"
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  sx={{ borderRadius: 3 }}
                >
                  <MenuItem value="All">All Categories</MenuItem>
                  <MenuItem value="Water">Water Supply</MenuItem>
                  <MenuItem value="Electricity">Electricity</MenuItem>
                  <MenuItem value="Roads">Roads & Transport</MenuItem>
                  <MenuItem value="Sanitation">Sanitation</MenuItem>
                </Select>
              </FormControl>
            </Paper>

            {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

            <TableContainer component={Paper} sx={{ borderRadius: 5, overflow: "hidden", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)" }}>
              <Table>
                <TableHead sx={{ bgcolor: "#f8fafc" }}>
                  <TableRow>
                    <TableCell><b>ID</b></TableCell>
                    <TableCell><b>Issue & Location</b></TableCell>
                    <TableCell><b>Priority</b></TableCell>
                    <TableCell><b>Status</b></TableCell>
                    <TableCell align="right"><b>Control</b></TableCell>
                  </TableRow>
                </TableHead>

                <TableBody sx={{ bgcolor: "white" }}>
                  {loading ? (
                    <TableRow><TableCell colSpan={5} align="center" sx={{ py: 10 }}><CircularProgress /></TableCell></TableRow>
                  ) : filteredIssues.map((issue) => (
                    <TableRow key={issue.id} hover>
                      <TableCell sx={{ color: "#64748b", fontWeight: "bold" }}>#{issue.id.toString().slice(-4)}</TableCell>
                      <TableCell>
                        <Typography variant="body1" fontWeight="700">{issue.title}</Typography>
                        <Typography variant="caption" color="text.secondary">📍 {issue.location || "Location not provided"}</Typography>
                        {issue.status === "On Hold" && (
                          <Typography variant="caption" sx={{ display: "block", color: "#b91c1c", mt: 1, fontWeight: 700 }}>
                            ⚠️ {issue.holdReason}
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell>
                        <Chip label={issue.priority || "Medium"} size="small" />
                      </TableCell>
                      <TableCell>
                        <Chip label={issue.status} sx={{ ...getStatusStyle(issue.status), fontWeight: "bold" }} />
                      </TableCell>
                      <TableCell align="right">
                        <Tooltip title="Modify Status">
                          <IconButton onClick={(e) => handleEditClick(e, issue.id)} color="primary">
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Fade>
      </Container>

      {/* Status Menu */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
        {["Pending", "In Progress", "On Hold", "Resolved"].map((opt) => (
          <MenuItem key={opt} onClick={() => handleMenuSelect(opt)}>{opt}</MenuItem>
        ))}
      </Menu>

      {/* Hold Reason Dialog */}
      <Dialog open={openHoldDialog} onClose={() => setOpenHoldDialog(false)} fullWidth maxWidth="xs">
        <DialogTitle>Hold Reason</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus fullWidth multiline rows={3}
            placeholder="e.g., Awaiting spare parts from vendor..."
            value={holdReasonInput}
            onChange={(e) => setHoldReasonInput(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenHoldDialog(false)}>Cancel</Button>
          <Button onClick={() => {
            if (selectedId && holdReasonInput) {
              handleStatusUpdate(selectedId, "On Hold", holdReasonInput);
              setOpenHoldDialog(false);
              setHoldReasonInput("");
            }
          }} variant="contained" color="error">Confirm Hold</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminIssueList;