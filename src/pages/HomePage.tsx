import React, { useState, useEffect, useCallback } from "react";
import {
  Box,
  Button,
  Container,
  Typography,
  Stack,
  AppBar,
  Toolbar,
  Paper,
  Fade,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import { useNavigate } from "react-router-dom";
import SpeedIcon from "@mui/icons-material/Speed";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

/* --- TYPES --- */
interface IssueCategory {
  slug: string;
  title: string;
  count: string;
  desc: string;
  img: string;
}

/* --- CONSTANTS --- */
const ISSUE_CATEGORIES: IssueCategory[] = [
  {
    slug: "roads",
    title: "Roads & Potholes",
    count: "1.2k Active",
    desc: "Broken roads and deep potholes cause accidents and damage vehicles. Report any road damage in your area to help us fix them quickly for safer travel.",
    img: "https://as2.ftcdn.net/v2/jpg/07/25/22/31/1000_F_725223153_cAJpLhacSQo2hlUbjpgJniQgbnAI0c4x.jpg" ,
  },
  {
    slug: "water",
    title: "Water Supply & Leaks",
    count: "340 Alerts",
    desc: "Clean water is precious. If you see a leaking pipe, water wastage, or have no water supply in your building, report it here to save every drop.",
    img: "https://www.aspe.org/pipeline/wp-content/uploads/sites/2/2020/03/pipe_leak_underground.jpg" ,
    },
  {
    slug: "garbage",
    title: "Garbage & Waste",
    count: "2k Resolved",
    desc: "Piles of trash and overflowing dustbins make our city dirty and spread diseases. Help our cleaning teams by reporting garbage spots that need attention.",
    img: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=1200" ,
  },
  {
    slug: "electricity",
    title: "Electricity & Lighting",
    count: "850 Fixed",
    desc: "Dark streets or hanging live wires are very dangerous. Report broken street lights or power issues to keep your neighborhood safe and bright.",
    img: "https://c7.uihere.com/files/328/206/445/industrial-mess-electric-power.jpg"
    ,
  },
  {
    slug: "animals",
    title: "Stray Animal Support",
    count: "120 Cases",
    desc: "If you see injured stray animals or a dangerous animal situation on the road, notify our rescue teams to ensure safety for both humans and animals.",
    img: "https://media.istockphoto.com/id/1157838628/photo/dog-tug-of-war-game-in-summer.jpg?s=170667a&w=0&k=20&c=KOEMT3REHJYBzPiApOpGSk_JPppLDlPWjO543YBSJJY=" ,  },
];

/* --- STYLES --- */
const btnStyle = {
  px: 4,
  py: 1.5,
  borderRadius: 3,
  fontWeight: 700,
  textTransform: "none" as const,
  fontSize: "1rem",
  background: "linear-gradient(135deg, #38BDF8, #2563EB)",
  boxShadow: "0 4px 14px rgba(37,99,235,0.4)",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "linear-gradient(135deg, #0EA5E9, #1D4ED8)",
    boxShadow: "0 6px 20px rgba(37,99,235,0.5)",
    transform: "translateY(-2px)",
  },
};

/* --- COMPONENT --- */
const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = (): void => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const checkTokenAndNavigate = useCallback(
    (pathWithToken: string, pathWithoutToken: string): void => {
      try {
        const token = localStorage.getItem("token");
  
        console.log("TOKEN:", token); // DEBUG
  
        // strict validation
        const isValidToken =
          token &&
          token !== "undefined" &&
          token !== "null" &&
          token.length > 20; // JWT always long
  
        if (isValidToken) {
          navigate(pathWithToken);
        } else {
          navigate(pathWithoutToken);
        }
      } catch (error) {
        console.error("Storage error:", error);
        navigate(pathWithoutToken);
      }
    },
    [navigate]
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#030712",
        color: "#fff",
        overflowX: "hidden",
      }}
    >
      {/* NAVBAR */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: isScrolled ? "rgba(3,7,18,0.9)" : "transparent",
          backdropFilter: isScrolled ? "blur(12px)" : "none",
          borderBottom: isScrolled
            ? "1px solid rgba(56,189,248,0.2)"
            : "none",
          transition: "all 0.3s ease-in-out",
        }}
      >
        <Toolbar sx={{ height: 80, justifyContent: "space-between" }}>
         {/* LOGO SECTION */}
         <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            sx={{ cursor: "pointer" }}
            onClick={() => navigate("/")}
          >
            {/* Direct path from public folder */}
            <Box
              component="img"
              src="/city-logo.svg" 
              alt="Smart City Logo"
              sx={{
                width: 45,
                height: 45,
                borderRadius: 1.5,
                objectFit: "contain",
                // Subtle glow effect matching your dark theme
                filter: "drop-shadow(0px 0px 8px rgba(14, 165, 233, 0.5))",
                transition: "transform 0.3s ease",
                "&:hover": {
                  transform: "scale(1.1)",
                },
              }}
            />
            <Typography
              variant="h5"
              fontWeight={900}
              sx={{
                color: "#fff",
                letterSpacing: 1,
                display: { xs: "none", sm: "block" },
              }}
            >
              SMART{" "}
              <Box component="span" sx={{ color: "#0ea5e9" }}>
                CITY
              </Box>
            </Typography>
          </Stack>
          <Stack direction="row" spacing={{ xs: 1, sm: 2 }} alignItems="center">
            <Button
              onClick={() => navigate("/about")}
              sx={{ color: "#cbd5f5", textTransform: "none" }}
            >
              About
            </Button>
          
          </Stack>
        </Toolbar>
      </AppBar>

      {/* HERO SECTION */}
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          backgroundImage: `linear-gradient(rgba(3,7,18,0.7), rgba(3,7,18,0.9)), url("https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1600&q=80")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container maxWidth="lg">
          <Fade in timeout={1000}>
            <Box textAlign="center">
              <Stack
                direction="row"
                justifyContent="center"
                alignItems="center"
                spacing={1}
                mb={3}
              >
                <SpeedIcon sx={{ color: "#38bdf8" }} />
                <Typography
                  variant="overline"
                  sx={{ color: "#38bdf8", letterSpacing: 3, fontWeight: 700 }}
                >
                  LIVE URBAN MONITORING
                </Typography>
              </Stack>

              <Typography
                variant="h1"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: "2.5rem", md: "5rem" },
                  mb: 3,
                  lineHeight: 1.1,
                }}
              >
                Your City, Perfected.
                <br />
                <Box
                  component="span"
                  sx={{
                    background: "linear-gradient(90deg,#38bdf8,#818cf8)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Impact in a Tap.
                </Box>
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  color: "#94a3b8",
                  maxWidth: 700,
                  mx: "auto",
                  mb: 5,
                  fontSize: { xs: "1rem", md: "1.25rem" },
                }}
              >
                Report neighborhood issues instantly. Track every repair. Build
                a smarter city together.
              </Typography>

              <Button
  size="large"
  variant="contained"
  onClick={() => navigate("/auth")}
  sx={{ ...btnStyle, px: 6, py: 2, fontSize: "1.1rem" }}
>
  Start Reporting Now
</Button>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* ISSUE CATEGORIES */}
      <Container maxWidth="lg" sx={{ py: 15 }}>
        <Typography
          variant="h3"
          fontWeight={900}
          textAlign="center"
          mb={12}
          sx={{ fontSize: { xs: "2rem", md: "3rem" } }}
        >
          EXPLORE ACTIVE CATEGORIES
        </Typography>

        <Stack spacing={{ xs: 10, md: 20 }}>
          {ISSUE_CATEGORIES.map((item: IssueCategory, idx: number) => (
            <Grid
              container
              spacing={{ xs: 4, md: 10 }}
              alignItems="center"
              key={item.slug}
              direction={idx % 2 === 0 ? "row" : "row-reverse"}
            >
              {/* Image */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Paper
                  elevation={0}
                  sx={{
                    height: { xs: 250, md: 450 },
                    borderRadius: 8,
                    overflow: "hidden",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <Box
                    component="img"
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </Paper>
              </Grid>

              {/* Text */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography
                  color="#38bdf8"
                  fontWeight={800}
                  sx={{ letterSpacing: 1, mb: 1 }}
                >
                  {item.count.toUpperCase()}
                </Typography>
                <Typography
                  variant="h3"
                  fontWeight={900}
                  mb={3}
                  sx={{ fontSize: { xs: "1.75rem", md: "2.5rem" } }}
                >
                  {item.title}
                </Typography>
                <Typography
                  color="#94a3b8"
                  fontSize="1.1rem"
                  mb={4}
                  sx={{ lineHeight: 1.7 }}
                >
                  {item.desc}
                </Typography>

                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() =>
                    checkTokenAndNavigate(`/categories/${item.slug}`, "/auth")
                  }
                  sx={btnStyle}
                >
                  View Resolution Data
                </Button>
              </Grid>
            </Grid>
          ))}
        </Stack>
      </Container>

      {/* FOOTER */}
      <Box
        sx={{
          py: 6,
          borderTop: "1px solid rgba(255,255,255,0.05)",
          textAlign: "center",
        }}
      >
        <Typography variant="body2" color="#4b5563">
          © {new Date().getFullYear()} SmartCityGov. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default HomePage;