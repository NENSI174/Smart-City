import React from "react";
import Grid from "@mui/material/Grid";

import {
  Box,
  Container,
  Typography,
  Stack,
  Paper,
  Button,
  Fade,
  IconButton,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import HubIcon from "@mui/icons-material/Hub";
import VerifiedIcon from "@mui/icons-material/Verified";
import PublicIcon from "@mui/icons-material/Public";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";

const STATS = [
  { label: "Issues Resolved", value: "15k+" },
  { label: "Active Citizens", value: "50k+" },
  { label: "Response Time", value: "< 24h" },
  { label: "City Coverage", value: "98%" },
];

const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      {/*  Back Button */}
      <IconButton
        onClick={() => navigate("/")}
        sx={{
          position: "fixed",
          top: 30,
          left: 30,
          bgcolor: "background.paper",
          boxShadow: 3,
          "&:hover": { transform: "scale(1.1)" },
        }}
      >
        <ArrowBackIosNewIcon />
      </IconButton>

      {/*  HERO */}
      <Container maxWidth="md" sx={{ pt: 15, pb: 10, textAlign: "center" }}>
        <Fade in timeout={1000}>
          <Box>
            <Typography
              variant="overline"
              color="primary"
              sx={{ letterSpacing: 3 }}
            >
              OUR MISSION
            </Typography>

            <Typography
              variant="h3"
              fontWeight={900}
              sx={{ mt: 2, mb: 3 }}
            >
              Smart governance powered by citizens
            </Typography>

            <Typography color="text.secondary" sx={{ fontSize: 18 }}>
              We transform city infrastructure using real-time citizen feedback.
              Faster response, full transparency, and smarter urban planning.
            </Typography>
          </Box>
        </Fade>
      </Container>

      {/*  STATS */}
      <Container sx={{ pb: 10 }}>
        <Grid container spacing={4}>
          {STATS.map((stat, i) => (
            
              <Grid key={i} size={{ xs: 6, md: 3 }}>

              <Paper
                sx={{
                  p: 4,
                  textAlign: "center",
                  borderRadius: 3,
                  bgcolor: "background.paper",
                  boxShadow: 3,
                  transition: "0.3s",
                  "&:hover": { transform: "translateY(-6px)" },
                }}
              >
                <Typography
                  variant="h4"
                  color="primary"
                  fontWeight={900}
                >
                  {stat.value}
                </Typography>
                <Typography color="text.secondary">
                  {stat.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* FEATURES */}
      <Container sx={{ pb: 12 }}>
        <Typography
          textAlign="center"
          variant="h4"
          fontWeight={900}
          mb={8}
        >
          Why SmartCity?
        </Typography>

        <Grid container spacing={4}>
          {[
            {
              icon: <VerifiedIcon fontSize="large" />,
              title: "Instant Verification",
              desc: "Geo-tagged reports ensure accurate and fast action.",
            },
            {
              icon: <AnalyticsIcon fontSize="large" />,
              title: "Smart Routing",
              desc: "AI routes issues to correct departments automatically.",
            },
            {
              icon: <PublicIcon fontSize="large" />,
              title: "Community Trust",
              desc: "Track progress from submission to resolution.",
            },
          ].map((f, i) => (
              <Grid key={i} size={{ xs: 12, md: 4 }}>

              <Paper
                sx={{
                  p: 5,
                  borderRadius: 3,
                  textAlign: "center",
                  bgcolor: "background.paper",
                  boxShadow: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-8px)",
                  },
                }}
              >
                <Box color="primary.main" mb={2}>
                  {f.icon}
                </Box>
                <Typography fontWeight={700} mb={1}>
                  {f.title}
                </Typography>
                <Typography color="text.secondary">
                  {f.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/*  CTA */}
      <Container sx={{ pb: 12 }}>
        <Paper
          sx={{
            p: 8,
            borderRadius: 3,
            textAlign: "center",
            bgcolor: "background.paper",
            boxShadow: 4,
          }}
        >
          <Typography variant="h4" fontWeight={900} mb={2}>
            Build a smarter city today
          </Typography>

          <Typography color="text.secondary" mb={4}>
            Join thousands of citizens improving urban life.
          </Typography>

          <Button
            variant="contained"
            size="large"
            onClick={() => navigate("/auth")}
          >
            Join Now
          </Button>
        </Paper>
      </Container>

      {/* FOOTER */}
      <Box sx={{ textAlign: "center", py: 5 }}>
        <Stack direction="row" spacing={1} justifyContent="center">
          <HubIcon color="primary" />
          <Typography fontWeight={900}>SMARTCITY</Typography>
        </Stack>
      </Box>
    </Box>
  );
};

export default AboutPage;
