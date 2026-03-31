import React, { useState } from "react";
import { 
  Container, Paper, Box, Tabs, Tab, Typography, Fade, IconButton 
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import LoginForm from "../components/Auth/LoginForm";
import RegisterForm from "../components/Auth/RegisterForm";

const AuthPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();

  // Smart City Background Image URL
  const bgImage = "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1920";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        // Background Image with a subtle overlay
        backgroundImage: `linear-gradient(rgba(30, 41, 59, 0.6), rgba(30, 41, 59, 0.6)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Floating Back Button */}
      <IconButton
        onClick={() => navigate("/")}
        sx={{
          position: "absolute",
          top: 40,
          left: 40,
          color: "#00A3FF",
          bgcolor: "white",
          "&:hover": { bgcolor: "#f0f9ff", transform: "scale(1.1)" },
          transition: "all 0.3s ease",
          zIndex: 10,
        }}
      >
        <ArrowBackIosNewIcon />
      </IconButton>

      <Container maxWidth="sm">
        <Paper 
          elevation={24} 
          sx={{ 
            borderRadius: "28px", 
            overflow: "hidden", 
            bgcolor: "rgba(255, 255, 255, 0.95)", // High opacity glass effect
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.3)"
          }}
        >
          <Box sx={{ p: { xs: 3, md: 5 }, textAlign: "center" }}>
            <Typography variant="h4" fontWeight="900" color="#00A3FF" sx={{ letterSpacing: "-1px", mb: 1 }}>
              SMARTCITY
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Enter your credentials to access the portal
            </Typography>

            <Tabs 
              value={activeTab} 
              onChange={(_, v) => setActiveTab(v)} 
              variant="fullWidth" 
              sx={{ 
                mb: 4,
                "& .MuiTab-root": { fontWeight: "bold", fontSize: "1rem" }
              }}
            >
              <Tab label="Sign In" />
              <Tab label="Register" />
            </Tabs>
            
            <Box sx={{ minHeight: "350px" }}>
              {activeTab === 0 ? (
                <Fade in={activeTab === 0} timeout={500}>
                  <Box><LoginForm /></Box>
                </Fade>
              ) : (
                <Fade in={activeTab === 1} timeout={500}>
                  <Box><RegisterForm /></Box>
                </Fade>
              )}
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default AuthPage;