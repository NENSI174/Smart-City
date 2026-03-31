import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  Stack,
  Alert,
  InputAdornment,
  IconButton,
  Typography,
  Paper,
  CircularProgress,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    setEmail("");
    setPassword("");
  }, []);

  const validate = () => {
    let valid = true;
    setEmailError("");
    setPasswordError("");
    setError("");

    if (!email) {
      setEmailError("Email is required");
      valid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      setEmailError("Enter a valid email");
      valid = false;
    }

    if (!password) {
      setPasswordError("Password is required");
      valid = false;
    } else if (password.length < 6) {
      setPasswordError("Minimum 6 characters required");
      valid = false;
    }

    return valid;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const response = await axios.post(`${BASE_URL}/api/auth/login`, {
        email,
        password,
      });

      const { token, role, email: responseEmail, id } = response.data;

      if (!token) {
        setError("Login failed: No token received");
        setLoading(false);
        return;
      }

      const userRole = role || "citizen";
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify({ email: responseEmail, id }));
      localStorage.setItem("role", userRole);
      localStorage.setItem("isLoggedIn", "true");

      const origin = location.state?.from || "/dashboard";

      if (userRole.toLowerCase() === "admin") {
        navigate("/admin/dashboard");
      } else if (userRole.toLowerCase() === "dept") {
        navigate("/department/dashboard");
      } else {
        navigate(origin);
      }
    } catch (err: any) {
      console.error("Login error:", err);
      setError(err.response?.data?.message || "Login failed. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
      <Paper elevation={6} sx={{ width: 360, p: 4, borderRadius: 4 }}>
        <Typography variant="h5" fontWeight={900} textAlign="center" mb={1} sx={{ letterSpacing: -0.5 }}>
          Citizen Access Portal
        </Typography>

        <Typography variant="body2" textAlign="center" color="text.secondary" mb={4}>
          Report neighborhood issues in seconds.
        </Typography>

        <Stack
          component="form"
          spacing={3}
          onSubmit={handleLogin}
          autoComplete="off" // Disable at form level
        >
          {/* 1. HONEYPOT TRICK: Browser will autofill these hidden inputs instead of your real ones */}
          <input type="text" name="email" style={{ display: 'none' }} tabIndex={-1} />
          <input type="password" name="password" style={{ display: 'none' }} tabIndex={-1} />

          {error && <Alert severity="error" variant="filled" sx={{ borderRadius: 2 }}>{error}</Alert>}

          <TextField
            label="Email Address"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!emailError}
            helperText={emailError}
            disabled={loading}
            // 2. AUTOCOMPLETE SETTINGS: "new-password" stops the browser from auto-injecting saved data
            autoComplete="new-password" 
            inputProps={{
              autoComplete: 'new-password',
              form: { autoComplete: 'off' },
            }}
          />

          <TextField
            label="Password"
            fullWidth
            type={showPass ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!passwordError}
            helperText={passwordError}
            disabled={loading}
            // 2. AUTOCOMPLETE SETTINGS
            autoComplete="new-password"
            inputProps={{
              autoComplete: 'new-password',
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPass(!showPass)} edge="end">
                    {showPass ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            sx={{
              py: 1.5,
              borderRadius: 2,
              fontWeight: 700,
              fontSize: "1rem",
              textTransform: "none",
              background: "linear-gradient(135deg, #38BDF8, #2563EB)",
              boxShadow: "0 4px 14px rgba(37, 99, 235, 0.4)",
              "&:hover": { background: "linear-gradient(135deg, #2563EB, #1D4ED8)" },
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Sign In"}
          </Button>

          <Button 
            variant="text" 
            onClick={() => navigate("/register")} 
            sx={{ textTransform: "none", color: "text.secondary" }}
          >
            Don't have an account? <Box component="span" sx={{ color: "#2563EB", ml: 0.5, fontWeight: 600 }}>Sign Up</Box>
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};

export default LoginForm;