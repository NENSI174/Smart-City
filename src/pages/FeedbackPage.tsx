import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import React from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Rating,
  TextField,
  Button,
  Stack,
  Divider,
  IconButton,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  Alert,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

// ✅ Added
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

interface FeedbackEntry {
  id: number;
  issue_id: string;
  rating: number;
  satisfied: string;
  comment: string;
  created_at: string;
}

const FeedbackPage: React.FC = () => {
  const auth = useContext(AuthContext);
  const { issueId } = useParams();
  const navigate = useNavigate();
  const role = (localStorage.getItem("role") || "user").toLowerCase();

  const [rating, setRating] = useState<number | null>(null);
  const [satisfied, setSatisfied] = useState("Yes");
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState<FeedbackEntry[]>([]);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState("");

    const bgImage =
    "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1920";

  const fetchFeedbacks = async () => {
    try {
      const token = localStorage.getItem("token");
      // ✅ localhost → BASE_URL
      const res = await fetch(`${BASE_URL}/api/feedback`, {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });

      if (!res.ok) throw new Error("Failed to load feedbacks");

      const data = await res.json();
      setReviews(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const filtered = issueId
    ? reviews.filter((r) => String(r.issue_id) === String(issueId))
    : reviews;

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!rating) {
      setError("Please select rating");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setError("You must login to submit feedback");
      return;
    }

    let email = "";
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      email = user.email || "";
    } catch {
      email = "";
    }

    if (!email) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        email = payload.email || "";
      } catch {
        email = "";
      }
    }

    if (!email) {
      setError("User email not found. Please login again.");
      return;
    }

    try {
      // ✅ localhost → BASE_URL
      const res = await fetch(`${BASE_URL}/api/feedback`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ issueId, email, rating, satisfied, comment }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Failed to submit feedback");

      setSuccess("Feedback submitted successfully!");
      setError("");
      setRating(null);
      setComment("");
      setSatisfied("Yes");
      await fetchFeedbacks();

    } catch (err: any) {
      setError(err.message || "Something went wrong");
      setSuccess("");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: 6,
        position: "relative",
        backgroundImage: `linear-gradient(rgba(15,23,42,0.85), rgba(15,23,42,0.85)), url(${bgImage})`,
        backgroundSize: "cover",
      }}
    >
      <IconButton
        onClick={() => navigate(-1)}
        sx={{
          position: "absolute",
          top: 25,
          left: 25,
          bgcolor: "white",
          color: "#1E293B",
          "&:hover": { bgcolor: "#f1f5f9", transform: "scale(1.1)" },
          zIndex: 10,
          transition: "all 0.2s",
        }}
      >
        <ArrowBackIcon />
      </IconButton>

      <Container maxWidth="md">
        <Typography
          variant="h4"
          textAlign="center"
          color="white"
          fontWeight="bold"
          mb={4}
        >
          Service Feedback
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        {role !== "admin" && role !== "dept" && (
          <Paper sx={{ p: 4, borderRadius: 4, mb: 4 }}>
            <Stack spacing={3}>
              <Typography variant="h6" fontWeight="bold">
                Rate your experience
              </Typography>

              <Rating
                value={rating}
                onChange={(_, value) => setRating(value)}
                size="large"
              />

              <FormLabel>Are you satisfied with the service?</FormLabel>
              <RadioGroup
                row
                value={satisfied}
                onChange={(e) => setSatisfied(e.target.value)}
              >
                <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="No" control={<Radio />} label="No" />
              </RadioGroup>

              <TextField
                label="Write your feedback"
                multiline
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                fullWidth
              />

              <Button
                variant="contained"
                onClick={handleSubmit}
                sx={{
                  borderRadius: 3,
                  background: "linear-gradient(135deg, #38BDF8, #2563EB)",
                }}
              >
                Submit Feedback
              </Button>
            </Stack>
          </Paper>
        )}

        <Typography variant="h6" color="white" fontWeight="bold" mb={2}>
          Previous Reviews
        </Typography>

        {filtered.length === 0 ? (
          <Typography color="white">No feedback yet.</Typography>
        ) : (
          <Stack spacing={2}>
            {filtered.map((item) => (
              <Paper
                key={item.id}
                sx={{ p: 3, borderRadius: 3, borderLeft: "5px solid #38BDF8" }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Rating value={item.rating} readOnly />
                  <Typography variant="caption">
                    {new Date(item.created_at).toLocaleDateString()}
                  </Typography>
                </Stack>

                <Typography mt={1} fontWeight="bold">
                  Satisfied: {item.satisfied}
                </Typography>

                {item.comment && (
                  <Typography color="text.secondary" sx={{ fontStyle: "italic" }}>
                    "{item.comment}"
                  </Typography>
                )}

                <Divider sx={{ mt: 1 }} />
              </Paper>
            ))}
          </Stack>
        )}
      </Container>
    </Box>
  );
};

export default FeedbackPage;