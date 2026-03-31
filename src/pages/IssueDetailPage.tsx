import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Paper,
  Box,
  Chip,
  IconButton,
  Stack,
  Divider,
  Button,
  Fade,
  CircularProgress,
  LinearProgress,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import InfoIcon from "@mui/icons-material/Info";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  severity: string;
  location: string;
  image?: string;
  status: string;
  date: string; 
  votes: number;
  hold_reason?: string; 
}

const IssueDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [issue, setIssue] = useState<Issue | null>(null);
  const [loading, setLoading] = useState(true);

  const bgImage = "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1920";

  useEffect(() => {
    const fetchIssue = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${BASE_URL}/api/issues/${id}`);
        const data = await res.json();
        setIssue(data);
      } catch (err) {
        console.error("Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchIssue();
  }, [id]);

  const handleVote = async () => {
    if (!issue) return;
    try {
      const res = await fetch(`${BASE_URL}/api/issues/${id}/vote`, { method: "PUT" });
      if (res.ok) {
        setIssue({ ...issue, votes: (issue.votes || 0) + 1 });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusColor = (status: string) => {
    if (status === "Resolved") return "success";
    if (status === "On Hold") return "warning";
    return "primary";
  };

  const getProgressValue = (status: string) => {
    if (status === "Resolved") return 100;
    if (status === "On Hold") return 50;
    return 15; // Default for Pending
  };

  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: '#0f172a' }}>
      <CircularProgress sx={{ color: 'white' }} />
    </Box>
  );

  if (!issue) return (
    <Container sx={{ mt: 10, textAlign: "center" }}>
      <Typography variant="h5">⚠️ Issue not found</Typography>
      <Button variant="contained" onClick={() => navigate(-1)} sx={{ mt: 2 }}>Go Back</Button>
    </Container>
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: 4,
        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.9)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <Container maxWidth="sm">
        <IconButton onClick={() => navigate(-1)} sx={{ mb: 2, color: "white", bgcolor: "rgba(255,255,255,0.1)", "&:hover": { bgcolor: "rgba(255,255,255,0.2)" } }}>
          <ArrowBackIcon />
        </IconButton>

        <Fade in timeout={600}>
          <Box>
            <Paper elevation={10} sx={{ p: 4, borderRadius: 5, bgcolor: "white", position: 'relative', overflow: 'hidden' }}>
              
              {/* Header Info */}
              <Typography variant="overline" color="text.secondary" fontWeight="bold">CASE ID: #{issue.id}</Typography>
              <Typography variant="h5" fontWeight="900" sx={{ mb: 1, color: "#1e293b" }}>{issue.title}</Typography>

              <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
                <Chip label={issue.category} size="small" variant="outlined" />
                <Chip label={issue.severity} color={issue.severity === "High" ? "error" : "info"} size="small" />
                <Chip label={issue.status} color={getStatusColor(issue.status) as any} size="small" sx={{ fontWeight: 'bold' }} />
              </Stack>

              {/* 🟠 ADMIN MESSAGE SECTION (Only shows on 'On Hold') */}
              {issue.status === "On Hold" && issue.hold_reason && (
                <Box sx={{ 
                  mb: 3, 
                  p: 2, 
                  bgcolor: "#fff7ed", 
                  borderRadius: 2, 
                  borderLeft: "5px solid #f97316", 
                  display: 'flex', 
                  gap: 1.5 
                }}>
                  <InfoIcon sx={{ color: "#f97316" }} />
                  <Box>
                    <Typography variant="subtitle2" color="#9a3412" fontWeight="800">Admin Update:</Typography>
                    <Typography variant="body2" color="#7c2d12">{issue.hold_reason}</Typography>
                  </Box>
                </Box>
              )}

              {/* 🔵 BLUE PROGRESS TRACKER (Shows on 'On Hold' or 'Resolved') */}
              {(issue.status === "On Hold" || issue.status === "Resolved") && (
                <Box sx={{ 
                  mb: 4, 
                  p: 2.5, 
                  borderRadius: 3, 
                  bgcolor: "#f0f9ff", 
                  border: "1px solid #bae6fd" 
                }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
                    <Typography variant="subtitle2" fontWeight="bold" color="#0369a1" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <TrackChangesIcon fontSize="small" /> Real-time Progress
                    </Typography>
                    <Typography variant="caption" fontWeight="bold" color="#0ea5e9">
                      {getProgressValue(issue.status)}%
                    </Typography>
                  </Stack>
                  
                  <LinearProgress 
                    variant="determinate" 
                    value={getProgressValue(issue.status)} 
                    sx={{ height: 10, borderRadius: 5, mb: 2, bgcolor: "#e0f2fe", "& .MuiLinearProgress-bar": { bgcolor: "#0ea5e9" } }} 
                  />

                  <Button 
                    fullWidth 
                    variant="contained" 
                    sx={{ 
                      borderRadius: 2, 
                      textTransform: 'none', 
                      fontWeight: 'bold', 
                      bgcolor: "#0284c7",
                      "&:hover": { bgcolor: "#0369a1" }
                    }}
                    onClick={() => alert("Redirecting to detailed timeline...")}
                  >
                    View Detailed Progress Timeline
                  </Button>
                </Box>
              )}

              {/* Issue Image */}
              {issue.image && (
                <Box component="img" src={issue.image} sx={{ width: "100%", maxHeight: 280, objectFit: "cover", borderRadius: 3, mb: 3, boxShadow: "0 4px 15px rgba(0,0,0,0.1)" }} />
              )}

              {/* Description */}
              <Typography variant="subtitle1" fontWeight="800" color="#334155">Problem Description</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>{issue.description}</Typography>

              {/* Upvote Card */}
              <Box sx={{ bgcolor: "#f8fafc", p: 2, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3, border: "1px solid #e2e8f0" }}>
                <Box>
                  <Typography variant="h6" fontWeight="900" color="#0f172a">{issue.votes || 0}</Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight="bold">Citizen Votes</Typography>
                </Box>
                <Button 
                  variant="contained" 
                  startIcon={<ThumbUpIcon />} 
                  onClick={handleVote}
                  disabled={issue.status === "Resolved"}
                  sx={{ borderRadius: 4, px: 3, background: "linear-gradient(135deg, #38BDF8, #2563EB)", fontWeight: 'bold' }}
                >
                  Upvote
                </Button>
              </Box>

              <Divider sx={{ my: 2 }} />
              
              <Stack spacing={0.5}>
                <Typography variant="body2" color="text.secondary"><b>Location:</b> {issue.location}</Typography>
                <Typography variant="body2" color="text.secondary"><b>Reported:</b> {new Date(issue.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</Typography>
              </Stack>

              {/* Feedback Button */}
              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate(`/feedback/${issue.id}`)}
                sx={{ mt: 4, py: 1.5, borderRadius: 3, fontWeight: 'bold', borderWidth: 2, "&:hover": { borderWidth: 2 } }}
              >
                View Citizens Feedback
              </Button>
            </Paper>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default IssueDetailPage;