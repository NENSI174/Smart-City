import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Paper,
  Typography,
  Stack,
  Button,
  Box,
  IconButton,
  Chip,
  Fade,
  CircularProgress,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import InfoIcon from "@mui/icons-material/Info";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

interface Issue {
  id: string;
  title: string;
  status: string;
  category: string;
  date: string;
  votes: number;
  hold_reason?: string; // Added to handle the Admin's message
}

const MyIssuesPage: React.FC = () => {
  const navigate = useNavigate();
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);

  const bgImage = "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1920";

  useEffect(() => {
    const token = localStorage.getItem("token");
    setLoading(true);

    fetch(`${BASE_URL}/api/issues`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message);
        setIssues(data);
      })
      .catch((err) => console.error("Fetch error:", err.message))
      .finally(() => setLoading(false));
  }, []);

  const getStatusColor = (status: string) => {
    const s = status?.toLowerCase();
    if (s === "resolved") return "success";
    if (s === "on hold" || s === "hold") return "warning"; // Orange for caution/delay
    if (s === "in progress") return "info"; // Blue for active work
    return "default"; // Default for pending
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        position: "relative",
        py: 4,
        backgroundImage: `linear-gradient(rgba(30,41,59,0.8), rgba(30,41,59,0.8)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Back Button */}
      <IconButton
        onClick={() => navigate(-1)}
        sx={{
          position: "absolute",
          top: 25,
          left: 25,
          bgcolor: "white",
          color: "#1976d2",
          "&:hover": { bgcolor: "#f1f5f9", transform: "scale(1.1)" },
          zIndex: 10,
          transition: "all 0.2s",
        }}
      >
        <ArrowBackIcon />
      </IconButton>

      <Container maxWidth="md">
        <Fade in timeout={600}>
          <Box>
            {/* Header */}
            <Stack direction="row" alignItems="center" justifyContent="center" spacing={2} sx={{ mb: 4, mt: 4 }}>
              <AssignmentIcon sx={{ color: "white", fontSize: 35 }} />
              <Typography variant="h4" fontWeight={900} color="white" sx={{ letterSpacing: -0.5 }}>
                My Reported Issues
              </Typography>
            </Stack>

            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
                <CircularProgress sx={{ color: 'white' }} />
              </Box>
            ) : !issues.length ? (
              <Paper sx={{ p: 5, textAlign: "center", borderRadius: 4, bgcolor: "rgba(255,255,255,0.95)" }}>
                <Typography variant="h6" color="text.secondary" mb={2}>
                  No issues reported yet.
                </Typography>
                <Button
                  variant="contained"
                  onClick={() => navigate("/report-issue")}
                  sx={{
                    background: "linear-gradient(135deg, #38BDF8, #2563EB)",
                    px: 4, py: 1.5, borderRadius: "8px", fontWeight: "bold", textTransform: "none",
                  }}
                >
                  Report an Issue
                </Button>
              </Paper>
            ) : (
              <Stack spacing={2.5}>
                {issues.map((issue) => (
                  <Paper
                    key={issue.id}
                    elevation={3}
                    sx={{
                      p: 3,
                      borderRadius: 5,
                      bgcolor: "rgba(255,255,255,0.95)",
                      backdropFilter: "blur(10px)",
                      transition: "all 0.3s",
                      border: "1px solid rgba(255,255,255,0.3)",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
                      },
                    }}
                  >
                    <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" spacing={2}>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" fontWeight={800} sx={{ color: "#0f172a", mb: 1 }}>
                          {issue.title}
                        </Typography>

                        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                          <Chip
                            label={issue.category}
                            size="small"
                            variant="outlined"
                            sx={{ fontWeight: 700, borderColor: "#e2e8f0", color: "#64748b" }}
                          />
                          <Chip
                            label={issue.status || "Pending"}
                            size="small"
                            color={getStatusColor(issue.status) as any}
                            sx={{ fontWeight: 900, textTransform: "uppercase", fontSize: "10px" }}
                          />
                        </Stack>

                        {/* --- ADMIN HOLD MESSAGE SECTION --- */}
                        {(issue.status === "On Hold" || issue.status === "Hold") && issue.hold_reason && (
                          <Box 
                            sx={{ 
                              mb: 2, p: 2, 
                              bgcolor: "#fff7ed", 
                              borderRadius: 3, 
                              borderLeft: "5px solid #f97316",
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: 1.5
                            }}
                          >
                            <InfoIcon sx={{ color: "#f97316", mt: 0.2 }} fontSize="small" />
                            <Box>
                              <Typography variant="caption" fontWeight={900} color="#c2410c" sx={{ textTransform: 'uppercase' }}>
                                Message from Admin
                              </Typography>
                              <Typography variant="body2" sx={{ color: "#9a3412", fontWeight: 500, lineHeight: 1.4 }}>
                                {issue.hold_reason}
                              </Typography>
                            </Box>
                          </Box>
                        )}

                        {/* Votes & Date */}
                        <Stack direction="row" alignItems="center" spacing={3}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1, bgcolor: "#f1f5f9", px: 1.5, py: 0.5, borderRadius: 2 }}>
                            <ThumbUpIcon sx={{ fontSize: 16, color: "#0284c7" }} />
                            <Typography variant="caption" fontWeight="bold" color="#334155">
                              {issue.votes || 0} Votes
                            </Typography>
                          </Box>
                          <Typography variant="caption" color="text.secondary" fontWeight={600}>
                            Reported: {issue.date}
                          </Typography>
                        </Stack>
                      </Box>

                      {/* Action Button */}
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Button
                          variant="contained"
                          fullWidth={false}
                          onClick={() => navigate(`/issue/${issue.id}`)}
                          sx={{
                            minWidth: "140px",
                            py: 1.2,
                            borderRadius: "12px",
                            fontWeight: "bold",
                            textTransform: "none",
                            background: "linear-gradient(135deg, #0ea5e9, #2563eb)",
                            boxShadow: "0 4px 10px rgba(37, 99, 235, 0.2)",
                          }}
                        >
                          View Progress
                        </Button>
                      </Box>
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            )}
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default MyIssuesPage;