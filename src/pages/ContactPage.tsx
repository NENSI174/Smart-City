import React from "react";
import {
  Container, Typography, Box, Grid, TextField, Button, Paper, 
  Stack, Accordion, AccordionSummary, AccordionDetails, IconButton
} from "@mui/material";
import { useNavigate } from 'react-router-dom';
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import EmailIcon from "@mui/icons-material/Email";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const ContactPage: React.FC = () => {
  const navigate = useNavigate();
  
  const faqs = [
    { 
      q: "What happens after I submit a report?", 
      a: "Your report is logged into the Municipal database and assigned a tracking ID for real-time monitoring." 
    },
    { 
      q: "Is a photo required for every report?", 
      a: "Yes. Evidence photos are mandatory to help maintenance teams validate and locate the issue accurately." 
    }
  ];

  return (
    <Box sx={{ bgcolor: "#fcfdfe", minHeight: "100vh", pb: 10 }}>
      
      {/* 🔙 Back Button */}
      <IconButton
        onClick={() => navigate("/")}
        sx={{
          position: "absolute", top: 30, left: { xs: 20, md: 40 },
          color: "#0ea5e9", bgcolor: "white", boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
          zIndex: 100, "&:hover": { bgcolor: "#f0f9ff" }
        }}
      >
        <ArrowBackIosNewIcon fontSize="small" />
      </IconButton>

      {/*  Minimal Header */}
      <Box sx={{ 
        bgcolor: "#030712", color: "white", pt: 10, pb: 15, textAlign: "center",
        backgroundImage: `radial-gradient(circle at 50% 100%, #0ea5e920, transparent)`,
      }}>
        <Container maxWidth="sm">
          <Typography variant="h4" fontWeight={800} letterSpacing="-0.02em">
            Support <Box component="span" sx={{ color: "#0ea5e9" }}>Center</Box>
          </Typography>
          <Typography sx={{ color: "#94a3b8", mt: 1, fontSize: "1.1rem" }}>
            Connecting Indian citizens with municipal solutions.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: -8 }}>
        <Grid container spacing={3} justifyContent="center">
          
          {/*  Main Form */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, borderRadius: 4, border: "1px solid #e2e8f0", boxShadow: "0 20px 40px -10px rgba(0,0,0,0.05)" }}>
              <Stack spacing={3}>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 5 }}>
                    <TextField label="Full Name" fullWidth variant="filled" required />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField label="Email" fullWidth variant="filled" required />
                  </Grid>
                </Grid>
                <TextField label="Issue Description" multiline rows={4} fullWidth variant="filled" required placeholder="Tell us exactly what needs fixing..." />
                
                {/*  Mandatory Upload Box */}
                <Box sx={{ 
                  p: 4, border: "2px dashed #cbd5e1", borderRadius: 3, 
                  bgcolor: "#f8fafc", textAlign: "center", 
                  transition: "all 0.2s", "&:hover": { borderColor: "#0ea5e9", bgcolor: "#f0f9ff" }
                }}>
                  <CloudUploadIcon sx={{ color: "#64748b", fontSize: 32, mb: 1 }} />
                  <Typography variant="body2" fontWeight={600} color="#1e293b">
                    Click to upload evidence photo *
                  </Typography>
                  <Typography variant="caption" color="text.secondary">JPG or PNG (Max 5MB)</Typography>
                </Box>

                <Button 
                  variant="contained" disableElevation
                  sx={{ bgcolor: "#0ea5e9", py: 1.8, fontWeight: 700, borderRadius: 2, textTransform: 'none', fontSize: "1rem" }}
                >
                  Submit Official Report
                </Button>
              </Stack>
            </Paper>
          </Grid>

          {/*  Contact Info Side Bar */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Stack spacing={2}>
              {/* Emergency Info */}
              <Box sx={{ p: 3, bgcolor: "#fff1f2", borderRadius: 4, border: "1px solid #fecdd3" }}>
                <Typography variant="overline" color="#e11d48" fontWeight={800}>Emergency Hotlines</Typography>
                <Typography variant="h6" fontWeight={700} color="#9f1239">112 / 101</Typography>
                <Typography variant="caption" color="#be123c">For immediate safety risks or fire hazards.</Typography>
              </Box>

              {/* Contact Details */}
              <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: "1px solid #e2e8f0" }}>
                <Stack spacing={2.5}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <EmailIcon sx={{ color: "#0ea5e9", fontSize: 20 }} />
                    <Typography variant="body2" fontWeight={500}>grievance@smartcity.gov.in</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <LocationOnIcon sx={{ color: "#0ea5e9", fontSize: 20 }} />
                    <Typography variant="body2" fontWeight={500}>CGO Complex, New Delhi</Typography>
                  </Box>
                </Stack>
              </Paper>

              {/* FAQ Preview */}
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" color="#64748b" mb={1} px={1}>Common Questions</Typography>
                {faqs.map((faq, index) => (
                  <Accordion key={index} elevation={0} sx={{ bgcolor: "transparent", "&:before": { display: "none" } }}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon fontSize="small" />} sx={{ px: 1 }}>
                      <Typography variant="body2" fontWeight={600} color="#334155">{faq.q}</Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ px: 1, pb: 2 }}>
                      <Typography variant="caption" color="text.secondary">{faq.a}</Typography>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Box>
            </Stack>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
};

export default ContactPage;