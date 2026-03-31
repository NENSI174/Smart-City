import React, { useEffect, useState } from "react";
import {
  Box, Typography, Paper, Stack, Select, MenuItem, Container,
  IconButton, TextField, CircularProgress, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Chip, Button, 
  Fade, Modal, Backdrop, Tooltip
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  Search as SearchIcon,
  Refresh as RefreshIcon,
  PauseCircleFilled as HoldIcon,
  CheckCircle as ResolveIcon,
  Delete as DeleteIcon, // ✅ New Icon
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [issues, setIssues] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  
  const [openHoldModal, setOpenHoldModal] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<any>(null);
  const [holdReason, setHoldReason] = useState("");

  const bgImage = "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1920";

  const fetchData = async () => {
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`${BASE_URL}/api/issues`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setIssues(Array.isArray(data) ? data : []);
    } catch (err) { 
      console.error("Fetch Error:", err); 
    } finally { 
      setLoading(false); 
    }
  };

  useEffect(() => { fetchData(); }, []);

  // ✅ DELETE FUNCTION
  const deleteIssue = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this issue? This action cannot be undone.")) return;

    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`${BASE_URL}/api/issues/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setIssues(issues.filter(issue => issue.id !== id)); // Remove from UI immediately
        console.log("Deleted successfully");
      } else {
        const errData = await res.json();
        alert(errData.message || "Delete failed");
      }
    } catch (err) {
      console.error("Delete Error:", err);
      alert("Network error while deleting.");
    }
  };

  const updateIssue = async (id: number, updates: any) => {
    const token = localStorage.getItem("token");
    let url = `${BASE_URL}/api/issues/${id}/status`;
    if (updates.department) {
      url = `${BASE_URL}/api/issues/assign/${id}`;
    }

    try {
      const res = await fetch(url, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json", 
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify(updates),
      });

      if (res.ok) {
        setOpenHoldModal(false);
        setHoldReason("");
        fetchData(); 
      } else {
        const errData = await res.json();
        alert(errData.message || "Update failed");
      }
    } catch (err) { 
      console.error("Update Error:", err);
      alert("Network error. Check console."); 
    }
  };

  const filteredIssues = issues.filter(i => 
    i.title?.toLowerCase().includes(search.toLowerCase()) || i.id?.toString().includes(search)
  );

  return (
    <Box sx={{ minHeight: "100vh", backgroundImage: `linear-gradient(rgba(15,23,42,0.85), rgba(15,23,42,0.85)), url(${bgImage})`, backgroundSize: "cover", py: 6, backgroundAttachment: 'fixed' }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
          <IconButton onClick={() => navigate(-1)} sx={{ bgcolor: "white", "&:hover": {bgcolor: "#f1f5f9"} }}><ArrowBackIcon color="primary" /></IconButton>
          <Typography variant="h3" fontWeight={900} color="white">Issue <span style={{ color: "#38bdf8" }}>Management</span></Typography>
          <IconButton onClick={fetchData} sx={{ color: "white", bgcolor: "rgba(255,255,255,0.1)" }}><RefreshIcon /></IconButton>
        </Stack>

        {/* Search */}
        <TextField
          fullWidth placeholder="Search by ID, Title or Category..."
          value={search} onChange={(e) => setSearch(e.target.value)}
          InputProps={{ startAdornment: <SearchIcon sx={{ mr: 1, color: "gray" }} /> }}
          sx={{ mb: 4, bgcolor: "white", borderRadius: "50px", "& .MuiOutlinedInput-root": { borderRadius: "50px", px: 2, "& fieldset": { border: "none" } } }}
        />

        <TableContainer component={Paper} sx={{ borderRadius: "20px", overflow: "hidden", boxShadow: "0 20px 25px -5px rgba(0,0,0,0.3)" }}>
          <Table>
            <TableHead sx={{ bgcolor: "#f8fafc" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 800, color: "#64748b" }}>ID</TableCell>
                <TableCell sx={{ fontWeight: 800, color: "#64748b" }}>Issue Details</TableCell>
                <TableCell sx={{ fontWeight: 800, color: "#64748b" }}>Assign Dept</TableCell>
                <TableCell sx={{ fontWeight: 800, color: "#64748b" }} align="center">Status</TableCell>
                <TableCell sx={{ fontWeight: 800, color: "#64748b" }} align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody sx={{ bgcolor: "white" }}>
              {loading ? (
                <TableRow><TableCell colSpan={5} align="center" sx={{ py: 10 }}><CircularProgress /></TableCell></TableRow>
              ) : filteredIssues.map((issue) => (
                <TableRow key={issue.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell sx={{ color: "#94a3b8", fontWeight: 700 }}>#{issue.id}</TableCell>
                  <TableCell>
                    <Typography fontWeight={800} color="#1e293b">{issue.title}</Typography>
                    <Typography variant="caption" sx={{ bgcolor: "#f1f5f9", px: 1, py: 0.2, borderRadius: 1, color: "#64748b", fontWeight: 700 }}>{issue.category}</Typography>
                  </TableCell>
                  
                  <TableCell>
                    <Select
                      size="small"
                      displayEmpty
                      value={issue.department || ""}
                      onChange={(e) => updateIssue(issue.id, { department: e.target.value })}
                      sx={{ borderRadius: "10px", minWidth: "160px", bgcolor: "#f8fafc", fontWeight: 600 }}
                    >
                      <MenuItem value="" disabled>Select Dept</MenuItem>
                      <MenuItem value="Roads">Roads</MenuItem>
                      <MenuItem value="Water">Water</MenuItem>
                      <MenuItem value="Electricity">Electricity</MenuItem>
                      <MenuItem value="Garbage">Garbage</MenuItem>
                      <MenuItem value="Drainage">Drainage</MenuItem>
                      <MenuItem value="Traffic">Traffic</MenuItem>
                      <MenuItem value="Other">Other</MenuItem>
                    </Select>
                  </TableCell>

                  <TableCell align="center">
                    <Chip 
                      label={issue.status} 
                      sx={{ 
                        fontWeight: 900, fontSize: "10px", textTransform: "uppercase",
                        bgcolor: issue.status === "Pending" ? "#fee2e2" : issue.status === "On Hold" ? "#fff7ed" : "#dcfce7",
                        color: issue.status === "Pending" ? "#ef4444" : issue.status === "On Hold" ? "#f97316" : "#22c55e" 
                      }} 
                    />
                  </TableCell>

                  <TableCell align="right">
                    <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                      <Tooltip title="Put on Hold">
                        <IconButton color="warning" size="small" onClick={() => { setSelectedIssue(issue); setOpenHoldModal(true); }}>
                          <HoldIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Resolve">
                        <IconButton color="success" size="small" onClick={() => updateIssue(issue.id, { status: "Resolved" })}>
                          <ResolveIcon />
                        </IconButton>
                      </Tooltip>
                      {/* ✅ DELETE BUTTON ADDED */}
                      <Tooltip title="Delete Issue">
                        <IconButton sx={{ color: "#ef4444" }} size="small" onClick={() => deleteIssue(issue.id)}>
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>

      {/* Modal remains same */}
      <Modal open={openHoldModal} onClose={() => setOpenHoldModal(false)} closeAfterTransition BackdropComponent={Backdrop} BackdropProps={{ timeout: 500 }}>
        <Fade in={openHoldModal}>
          <Box sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 400, bgcolor: "white", borderRadius: "24px", p: 4, boxShadow: 24 }}>
            <Typography variant="h6" fontWeight={900} mb={1} color="#1e293b">Hold Reason</Typography>
            <Typography variant="body2" color="text.secondary" mb={3}>Issue: {selectedIssue?.title}</Typography>
            <TextField
              fullWidth multiline rows={3}
              placeholder="Why are you putting this on hold?"
              value={holdReason}
              onChange={(e) => setHoldReason(e.target.value)}
              sx={{ mb: 3, "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
            <Stack direction="row" spacing={2}>
              <Button fullWidth variant="outlined" onClick={() => setOpenHoldModal(false)} sx={{ borderRadius: "12px", textTransform: "none", fontWeight: 700 }}>Cancel</Button>
              <Button 
                fullWidth variant="contained" color="warning"
                disabled={!holdReason.trim()}
                onClick={() => updateIssue(selectedIssue.id, { status: "On Hold", hold_reason: holdReason })}
                sx={{ borderRadius: "12px", fontWeight: 800, textTransform: "none" }}
              >
                Confirm Hold
              </Button>
            </Stack>
          </Box>
        </Fade>
      </Modal>
    </Box>
  );
};

export default AdminDashboard;