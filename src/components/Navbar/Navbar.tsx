import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Stack, Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import HubIcon from '@mui/icons-material/Hub';
import LoginIcon from '@mui/icons-material/Login';
import logo from '/city-logo.svg'; // Public folder se direct access

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AppBar 
      position="fixed" 
      elevation={0} 
      sx={{ 
        bgcolor: isScrolled ? 'rgba(3, 7, 18, 0.8)' : 'transparent',
        backdropFilter: 'blur(12px)',
        transition: 'all 0.4s ease',
        borderBottom: isScrolled ? '1px solid rgba(56, 189, 248, 0.2)' : 'none',
        zIndex: 1201
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', height: 80 }}>
        <Stack direction="row" spacing={1} alignItems="center" onClick={() => navigate('/')} sx={{ cursor: 'pointer' }}>
          <Box sx={{ bgcolor: '#0ea5e9', p: 0.8, borderRadius: 1.5, display: 'flex' }}>
            <HubIcon sx={{ color: 'white' }} />
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 900, letterSpacing: -1 }}>
            SMART<Box component="span" sx={{ color: '#0ea5e9' }}>CITY</Box>
          </Typography>
        </Stack>

        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            onClick={() => navigate('/about')}
            sx={{
              color: '#0ea5e9',
              borderColor: 'rgba(14, 165, 233, 0.5)',
              borderRadius: 3,
              px: 3,
              fontWeight: 700,
              textTransform: 'none',
              '&:hover': {
                bgcolor: 'rgba(14, 165, 233, 0.05)',
                borderColor: '#0ea5e9',
              },
            }}
          >
            About
          </Button>

          <Button
            variant="outlined"
            onClick={() => navigate('/contact')}
            sx={{
              color: '#0ea5e9',
              borderColor: 'rgba(14, 165, 233, 0.5)',
              borderRadius: 3,
              px: 3,
              fontWeight: 700,
              textTransform: 'none',
              '&:hover': {
                bgcolor: 'rgba(14, 165, 233, 0.05)',
                borderColor: '#0ea5e9',
              },
            }}
          >
            Contact
          </Button>

          <Button 
            variant="contained" 
            startIcon={<LoginIcon />}
            onClick={() => navigate('/auth')}
            sx={{ 
              bgcolor: '#0ea5e9', borderRadius: 3, px: 3, fontWeight: 700,
              textTransform: 'none', '&:hover': { bgcolor: '#0284c7' }
            }}
          >
            Citizen Login
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
