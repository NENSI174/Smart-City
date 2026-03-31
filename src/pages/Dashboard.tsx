import React from "react";
// ✅ Changed to Grid2 to support the 'size' prop correctly
import Grid from "@mui/material/Grid"; 
import {
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  IconButton,
  Fade,
  Stack, // ✅ Added for layout helper
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import ListAltIcon from "@mui/icons-material/ListAlt";
import RateReviewIcon from "@mui/icons-material/RateReview";
import LogoutButton from "../components/LogoutButton";

const Dashboard = () => {
  const navigate = useNavigate();

  const bgImage =
    "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1920";

  const cardStyle = {
    textAlign: "center",
    p: 3,
    cursor: "pointer",
    height: "100%", // ✅ Ensures cards in a row have equal height
    borderRadius: 4,
    bgcolor: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    transition: "all 0.3s ease",
    "&:hover": {
      transform: "translateY(-6px)",
      boxShadow: "0 12px 30px rgba(0,0,0,0.3)",
      bgcolor: "#ffffff",
    },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        position: "relative",
        backgroundImage: `linear-gradient(rgba(30,41,59,0.7), rgba(30,41,59,0.7)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Back Arrow */}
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

      {/* Logout */}
      <Box sx={{ position: "absolute", top: 20, right: 20, zIndex: 1000 }}>
        <LogoutButton />
      </Box>

      <Container maxWidth="lg" sx={{ pt: 12, pb: 8 }}>
        <Fade in timeout={600}>
          <Box>
            <Stack spacing={1} alignItems="center" sx={{ mb: 8 }}>
              <Typography
                variant="h2"
                fontWeight={900}
                color="white"
                sx={{ letterSpacing: "-2px", textAlign: "center" }}
              >
                City Issue <span style={{ color: "#38bdf8" }}>Tracker</span>
              </Typography>
              <Typography
                variant="h6"
                sx={{ color: "rgba(255,255,255,0.8)", textAlign: "center" }}
              >
                Empowering citizens to build a better city together.
              </Typography>
            </Stack>

            {/* ✅ Using Grid2 container */}
            <Grid container spacing={4} justifyContent="center">
              {/* Report Issue */}
              <Grid size={{ xs: 12, sm: 4 }}>
                <Card sx={cardStyle} onClick={() => navigate("/report")}>
                  <CardContent>
                    <AddCircleOutlineIcon sx={{ fontSize: 60, color: "#1976d2", mb: 2 }} />
                    <Typography variant="h5" fontWeight={700} gutterBottom>
                      Report Issue
                    </Typography>
                    <Typography color="text.secondary">
                      Notice something broken? Let us know.
                    </Typography>
                    <Button variant="contained" sx={{ mt: 3, borderRadius: 2 }}>
                      Report
                    </Button>
                  </CardContent>
                </Card>
              </Grid>

              {/* My Issues */}
              <Grid size={{ xs: 12, sm: 4 }}>
                <Card sx={cardStyle} onClick={() => navigate("/my-issues")}>
                  <CardContent>
                    <ListAltIcon sx={{ fontSize: 60, color: "#9c27b0", mb: 2 }} />
                    <Typography variant="h5" fontWeight={700} gutterBottom>
                      My Issues
                    </Typography>
                    <Typography color="text.secondary">
                      Track the progress of your reports.
                    </Typography>
                    <Button variant="contained" color="secondary" sx={{ mt: 3, borderRadius: 2 }}>
                      View Status
                    </Button>
                  </CardContent>
                </Card>
              </Grid>

              {/* Feedback */}
              <Grid size={{ xs: 12, sm: 4 }}>
                <Card sx={cardStyle} onClick={() => navigate("/feedback")}>
                  <CardContent>
                    <RateReviewIcon sx={{ fontSize: 60, color: "#2e7d32", mb: 2 }} />
                    <Typography variant="h5" fontWeight={700} gutterBottom>
                      Feedback
                    </Typography>
                    <Typography color="text.secondary">
                      Share your experience with us.
                    </Typography>
                    <Button variant="contained" color="success" sx={{ mt: 3, borderRadius: 2 }}>
                      Review
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default Dashboard;