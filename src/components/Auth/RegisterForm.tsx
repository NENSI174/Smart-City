import axios from "axios";
import React, { useState } from "react";
import { TextField, Button, Stack, Container, Paper, Typography } from "@mui/material";
import Grid from '@mui/material/Grid';
import { useNavigate } from "react-router-dom";

// ✅ Added
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

interface FormData {
  name: string;
  email: string;
  dob: string;
  aadhar: string;
  pin: string;
  password: string;
  location: string;
}

const RegisterForm: React.FC = () => {
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    dob: "",
    aadhar: "",
    pin: "",
    password: "",
    location: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [geoLoading, setGeoLoading] = useState(false);

  const handleGetLocation = () => {
    if (!navigator.geolocation) return alert("Geolocation not supported");
    setGeoLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await response.json();
          const address = data?.address || {};
          const locationText =
            address.city ||
            address.town ||
            address.village ||
            data.display_name ||
            `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
          setFormData((prev) => ({ ...prev, location: locationText }));
        } catch (err) {
          console.error(err);
          setFormData((prev) => ({
            ...prev,
            location: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
          }));
        } finally {
          setGeoLoading(false);
        }
      },
      () => {
        alert("Location access denied");
        setGeoLoading(false);
      }
    );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if ((name === "aadhar" || name === "pin") && !/^\d*$/.test(value)) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const temp: Partial<Record<keyof FormData, string>> = {};
    if (!formData.name.trim()) temp.name = "Full name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) temp.email = "Invalid email";
    if (!formData.dob || formData.dob >= today) temp.dob = "Invalid Date of Birth";
    if (!/^\d{12}$/.test(formData.aadhar)) temp.aadhar = "Aadhar must be 12 digits";
    if (!/^\d{6}$/.test(formData.pin)) temp.pin = "PIN must be 6 digits";
    if (formData.password.length < 6) temp.password = "Min 6 characters";
    if (!formData.location.trim()) temp.location = "Please provide your location";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      console.log("Sending data:", formData);

      // ✅ localhost → BASE_URL
      const response = await axios.post(`${BASE_URL}/api/auth/register`, {
        name: formData.name,
        email: formData.email.trim(),
        password: formData.password,
      });

      console.log("REGISTER RESPONSE:", response.data);

      alert("Registration successful");
      navigate("/auth");  // ✅ was /login — your route is /auth
    } catch (err: any) {
      console.log("ERROR:", err.response);
      alert(err.response?.data?.message || "Register failed");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: "16px" }}>
        <Typography variant="h5" gutterBottom fontWeight={700} align="center">
          Create Account
        </Typography>

        <Stack spacing={2} component="form" onSubmit={handleSubmit} noValidate autoComplete="off">
          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                fullWidth size="small"
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={!!errors.name}
                helperText={errors.name}
                autoComplete="off"
              />
            </Grid>

            <Grid size={12}>
              <TextField
                fullWidth size="small"
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                autoComplete="new-email"
              />
            </Grid>

            <Grid size={12}>
              <TextField
                fullWidth size="small"
                label="Date of Birth"
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
                error={!!errors.dob}
                helperText={errors.dob}
                autoComplete="off"
              />
            </Grid>

            <Grid size={12}>
              <TextField
                fullWidth size="small"
                label="Location (City)"
                name="location"
                value={formData.location}
                onChange={handleChange}
                error={!!errors.location}
                helperText={errors.location || "Click 'Use My Location' to auto-fill"}
                placeholder="Click 'Use My Location' to auto-fill"
                autoComplete="off"
              />
              <Button
                size="small"
                onClick={handleGetLocation}
                disabled={geoLoading}
                sx={{ mt: 1 }}
              >
                {geoLoading ? "Fetching..." : "Use My Location"}
              </Button>
            </Grid>

            <Grid size={6}>
              <TextField
                fullWidth size="small"
                label="Aadhar ID"
                name="aadhar"
                value={formData.aadhar}
                onChange={handleChange}
                inputProps={{ maxLength: 12 }}
                error={!!errors.aadhar}
                helperText={errors.aadhar}
                autoComplete="off"
              />
            </Grid>

            <Grid size={6}>
              <TextField
                fullWidth size="small"
                label="PIN Code"
                name="pin"
                value={formData.pin}
                onChange={handleChange}
                inputProps={{ maxLength: 6 }}
                error={!!errors.pin}
                helperText={errors.pin}
                autoComplete="off"
              />
            </Grid>

            <Grid size={12}>
              <TextField
                fullWidth size="small"
                label="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
                autoComplete="new-password"
              />
            </Grid>
          </Grid>

          <Button
            type="submit"
            fullWidth
            sx={{
              mt: 2,
              py: 1.1,
              borderRadius: "10px",
              fontWeight: 700,
              textTransform: "none",
              background: "linear-gradient(135deg, #38BDF8, #2563EB)",
              color: "#fff",
              "&:hover": { background: "linear-gradient(135deg, #0EA5E9, #1D4ED8)" },
            }}
          >
            Register Now
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
};

export default RegisterForm;