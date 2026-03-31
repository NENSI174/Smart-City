import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Paper,
  MenuItem,
  Stack,
  InputAdornment,
  IconButton,
  Alert,
  Fade,
} from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import axios from "axios";

const ISSUE_CATEGORIES = [
  { slug: "road", title: "Roads & Potholes" },
  { slug: "water", title: "Water Issues" },
  { slug: "garbage", title: "Garbage & Waste" },
  { slug: "electricity", title: "Electricity" },
  { slug: "drainage", title: "Drainage & Sewage" },
  { slug: "traffic", title: "Traffic Problems" },
  { slug: "other", title: "Other" },
];

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const ReportIssuePage: React.FC = () => {
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [geoLoading, setGeoLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    severity: "",
    location: "",
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];

      if (file.size > 5 * 1024 * 1024) {
        setError("Image must be less than 5MB");
        return;
      }

      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError("");
    }
  };

  const handleGetLocation = () => {
    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
          );
          const data = await res.json();

          setFormData((prev) => ({
            ...prev,
            location: data.display_name || `${lat}, ${lon}`,
          }));

          setSuccess("Location fetched!");
        } catch {
          setFormData((prev) => ({
            ...prev,
            location: `${lat}, ${lon}`,
          }));
        } finally {
          setGeoLoading(false);
        }
      },
      () => {
        setError("Location permission denied");
        setGeoLoading(false);
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validations
    if (!formData.title) return setError("Title required");
    if (!formData.category) return setError("Select category");
    if (!formData.severity) return setError("Select severity");
    if (!formData.location) return setError("Location required");
    if (!formData.description) return setError("Description required");

    setSubmitting(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const data = new FormData();
      Object.entries(formData).forEach(([k, v]) => data.append(k, v));
      if (imageFile) data.append("image", imageFile);

      await axios.post(`${BASE_URL}/api/issues`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setSuccess("Issue reported successfully!");

      // Clear form
      setFormData({
        title: "",
        description: "",
        category: "",
        severity: "",
        location: "",
      });
      setImageFile(null);
      setPreviewUrl(null);

      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (err: any) {
      if (err.response?.status === 401) {
        setError("Your session has expired. Please log in again.");
      } else {
        setError(err.response?.data?.message || "Submit failed. Check connection.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const bgImage = "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1920";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: `linear-gradient(rgba(30,41,59,0.7), rgba(30,41,59,0.7)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        py: 4,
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
        <ArrowBackIosNewIcon />
      </IconButton>

      <Container maxWidth="sm" sx={{ pt: 5 }}>
        <Fade in>
          <Typography variant="h4" textAlign="center" color="white" mb={2} fontWeight={700}>
            Report Issue
          </Typography>
        </Fade>

        <Paper sx={{ p: 3, borderRadius: 4, boxShadow: "0 10px 25px rgba(0,0,0,0.2)" }}>
          <form onSubmit={handleSubmit}>
            <Stack spacing={2.5}>
              {error && <Alert severity="error">{error}</Alert>}
              {success && <Alert severity="success">{success}</Alert>}

              {/* IMAGE UPLOAD */}
              <Box
                sx={{
                  width: "100%",
                  height: 200,
                  border: imageFile ? "none" : "2px dashed #BCC5D1",
                  borderRadius: "12px",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: imageFile ? "transparent" : "#F9FAFB",
                }}
              >
                {previewUrl ? (
                  <Box sx={{ width: "100%", height: "100%", position: "relative" }}>
                    <img
                      src={previewUrl}
                      alt="Preview"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => {
                        setImageFile(null);
                        setPreviewUrl(null);
                      }}
                      sx={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        bgcolor: "#D93025",
                        textTransform: "none",
                        "&:hover": { bgcolor: "#B21F16" },
                      }}
                    >
                      Remove
                    </Button>
                  </Box>
                ) : (
                  <Button
                    component="label"
                    sx={{
                      color: "#6B7280",
                      textTransform: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: 1,
                      width: "100%",
                      height: "100%",
                    }}
                  >
                    <CloudUploadIcon sx={{ fontSize: 32 }} />
                    <Typography variant="body2">Upload Evidence (Photo)</Typography>
                    <input hidden type="file" accept="image/*" onChange={handleImageUpload} />
                  </Button>
                )}
              </Box>

              <TextField
                label="Issue Title"
                placeholder="Brief summary (e.g., Pothole on Main St)"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                fullWidth
              />

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  select
                  label="Category"
                  fullWidth
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {ISSUE_CATEGORIES.map((c) => (
                    <MenuItem key={c.slug} value={c.slug}>
                      {c.title}
                    </MenuItem>
                  ))}
                </TextField>

                <TextField
                  select
                  label="Severity"
                  fullWidth
                  value={formData.severity}
                  onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                >
                  <MenuItem value="Low">Low</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                </TextField>
              </Stack>

              <TextField
                label="Location"
                placeholder="Street address or area"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleGetLocation} color="primary" disabled={geoLoading}>
                        <Typography variant="caption" fontWeight="bold" sx={{ mr: 0.5 }}>
                          {geoLoading ? "..." : "GPS"}
                        </Typography>
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                label="Detailed Description"
                multiline
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />

              <Button
                type="submit"
                variant="contained"
                disabled={submitting}
                sx={{
                  py: 1.5,
                  fontWeight: 700,
                  fontSize: "1rem",
                  textTransform: "none",
                  borderRadius: 2,
                  background: "linear-gradient(135deg, #38BDF8, #2563EB)",
                  boxShadow: "0 4px 14px rgba(37, 99, 235, 0.4)",
                  "&:hover": {
                    background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
                  },
                }}
              >
                {submitting ? "Submitting Issue..." : "Submit Report"}
              </Button>
            </Stack>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default ReportIssuePage;