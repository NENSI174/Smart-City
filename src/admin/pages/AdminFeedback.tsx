import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Stack,
  IconButton,
  Fade,
  CircularProgress,
  Alert,
  Rating,
  Chip,
  Divider,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

// ✅ Added
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

interface FeedbackEntry {
  id: number;
  issue_id: string;
  email: string;
  rating: number;
  satisfied: string;
  comment: string;
  created_at: string;
}

const AdminFeedbackPage: React.FC = () => {
  const navigate = useNavigate();
  const [feedbacks, setFeedbacks] = useState<FeedbackEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [avgRating, setAvgRating] = useState(0);

  const bgImage =
    "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1920";

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const token = localStorage.getItem("token");
        // ✅ localhost → BASE_URL
        const res = await fetch(`${BASE_URL}/api/feedback`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to fetch feedback");

        const data: FeedbackEntry[] = await res.json();
        setFeedbacks(data);

        if (data.length > 0) {
          const total = data.reduce((sum, f) => sum + (f.rating || 0), 0);
          setAvgRating(Number((total / data.length).toFixed(1)));
        }
      } catch (err: any) {
        setError(err.message || "Failed to load feedback");
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, []);

  const getSatisfiedColor = (satisfied: string) => {
    return satisfied === "Yes"
      ? { bgcolor: "#d1fae5", color: "#065f46" }
      : { bgcolor: "#fee2e2", color: "#991b1b" };
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: `linear-gradient(rgba(15,23,42,0.85), rgba(15,23,42,0.85)), url(${bgImage})`,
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
          top: 40,
          left: 40,
          bgcolor: "#ffffff",
          color: "#1E293B",
          "&:hover": { bgcolor: "#f1f5f9", transform: "scale(1.1)" },
        }}
      >
        <ArrowBackIcon />
      </IconButton>

      <Container maxWidth="md">
        <Fade in timeout={800}>
          <Box>
            <Stack alignItems="center" spacing={1} mb={5}>
              <Typography variant="h3" fontWeight={900} color="white">
                All{" "}
                <Box component="span" sx={{ color: "#38bdf8" }}>
                  Feedback
                </Box>
              </Typography>
              <Typography color="#94a3b8" textAlign="center">
                Community ratings and reviews
              </Typography>

              {!loading && feedbacks.length > 0 && (
                <Stack direction="row" spacing={3} mt={1}>
                  <Typography color="white">
                    Total:{" "}
                    <strong style={{ color: "#38bdf8" }}>{feedbacks.length}</strong>
                  </Typography>
                  <Typography color="white">
                    Avg Rating:{" "}
                    <strong style={{ color: "#facc15" }}>⭐ {avgRating}</strong>
                  </Typography>
                  <Typography color="white">
                    Satisfied:{" "}
                    <strong style={{ color: "#4ade80" }}>
                      {feedbacks.filter((f) => f.satisfied === "Yes").length}
                    </strong>
                  </Typography>
                </Stack>
              )}
            </Stack>

            {error && (
              <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
                {error}
              </Alert>
            )}

            {loading ? (
              <Box display="flex" justifyContent="center" py={6}>
                <CircularProgress sx={{ color: "white" }} />
              </Box>
            ) : feedbacks.length === 0 ? (
              <Paper sx={{ p: 6, borderRadius: 4, textAlign: "center" }}>
                <Typography color="text.secondary">
                  No feedback submitted yet.
                </Typography>
              </Paper>
            ) : (
              <Stack spacing={2}>
                {feedbacks.map((item) => (
                  <Paper
                    key={item.id}
                    sx={{ p: 3, borderRadius: 3, borderLeft: "5px solid #38bdf8" }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="flex-start"
                      flexWrap="wrap"
                      gap={1}
                    >
                      <Stack spacing={0.5}>
                        <Rating value={item.rating} readOnly size="small" />
                        <Typography variant="caption" color="text.secondary">
                          {item.email}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Issue #{String(item.issue_id).slice(-6)}
                        </Typography>
                      </Stack>

                      <Stack alignItems="flex-end" spacing={0.5}>
                        <Chip
                          label={`Satisfied: ${item.satisfied}`}
                          size="small"
                          sx={{ ...getSatisfiedColor(item.satisfied), fontWeight: "bold" }}
                        />
                        <Typography variant="caption" color="text.secondary">
                          {new Date(item.created_at).toLocaleDateString()}
                        </Typography>
                      </Stack>
                    </Stack>

                    {item.comment && (
                      <>
                        <Divider sx={{ my: 1.5 }} />
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontStyle: "italic" }}
                        >
                          "{item.comment}"
                        </Typography>
                      </>
                    )}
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

export default AdminFeedbackPage;