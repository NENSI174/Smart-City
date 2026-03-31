import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Box, Container, Typography, Grid, Paper, IconButton, Fade, Stack 
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { ISSUE_CATEGORIES } from '../data/categories';

const CategoryDetailPage = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();

  // Find the data for the selected category
  const category = ISSUE_CATEGORIES.find(c => c.slug === categoryId);

  if (!category) {
    return (
      <Box sx={{ bgcolor: '#030712', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography color="white" variant="h5">Category Not Found</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ 
      bgcolor: '#030712', 
      minHeight: '100vh', 
      color: 'white', 
      py: 6,
      backgroundImage: `radial-gradient(circle at 0% 0%, rgba(14, 165, 233, 0.1), transparent 40%)`,
      position: 'relative'
    }}>
      <Container maxWidth="lg">
        <Fade in timeout={800}>
          <Box>
            {/* 🔙 Sleek Back Arrow Only */}
            <IconButton
              onClick={() => navigate("/")}
              sx={{
                mb: 4,
                color: "#38bdf8",
                border: "1px solid rgba(56, 189, 248, 0.2)",
                bgcolor: "rgba(15, 23, 42, 0.5)",
                "&:hover": { 
                  bgcolor: "rgba(56, 189, 248, 0.1)", 
                  transform: "translateX(-5px)",
                  borderColor: "#38bdf8"
                },
                transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              }}
            >
              <ArrowBackIcon />
            </IconButton>

            <Grid container spacing={8} alignItems="center">
              {/* Left Column: Text Content */}
              <Grid size={{ xs: 12, md: 7 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                  <Box sx={{ width: 12, height: 12, bgcolor: '#0ea5e9', borderRadius: '50%', boxShadow: '0 0 10px #0ea5e9' }} />
                  <Typography variant="overline" sx={{ color: '#38bdf8', fontWeight: 800, letterSpacing: 2 }}>
                    Live Resolution Insights
                  </Typography>
                </Stack>
                
                <Typography variant="h2" sx={{ fontWeight: 900, mb: 3, letterSpacing: -1 }}>
                  {category.title}
                </Typography>
                
                <Typography variant="h6" sx={{ color: '#94a3b8', mb: 5, lineHeight: 1.7, fontWeight: 400 }}>
                  {category.desc}
                </Typography>
                
                {/* Visual Stats Section */}
                <Grid container spacing={4}>
                  {[
                    { label: 'Resolved', value: '88%', color: '#10b981' },
                    { label: 'Pending', value: '12%', color: '#f59e0b' },
                    { label: 'Efficiency', value: 'High', color: '#818cf8' }
                  ].map((item) => (
                    <Grid size={{ xs: 4 }} key={item.label}>
                      <Paper elevation={0} sx={{ 
                        p: 2, 
                        bgcolor: 'rgba(15, 23, 42, 0.5)', 
                        border: '1px solid rgba(56, 189, 248, 0.1)', 
                        borderRadius: 3 
                      }}>
                        <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mb: 0.5 }}>{item.label}</Typography>
                        <Typography variant="h5" sx={{ fontWeight: 800, color: item.color }}>
                          {item.value}
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Grid>

              {/* Right Column: Image */}
              <Grid size={{ xs: 12, md: 7 }}>
                <Paper sx={{ 
                  borderRadius: 10, 
                  overflow: 'hidden', 
                  height: { xs: 300, md: 450 },
                  position: 'relative',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                  '& img': { transition: '0.6s ease' },
                  '&:hover img': { transform: 'scale(1.05)' }
                }}>
                  <Box 
                    component="img" 
                    src={category.img} 
                    alt={category.title}
                    sx={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </Paper>
              </Grid>
            </Grid>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default CategoryDetailPage;