import React, { useEffect, useState } from "react";
// ✅ Added 'Stack' to the imports
import { 
  Box, 
  Container, 
  Typography, 
  Paper, 
  Grid, 
  CircularProgress, 
  IconButton, 
  Stack 
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { 
  PieChart, Pie, Cell, BarChart, Bar, 
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend 
} from "recharts";
import { useNavigate } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const COLORS = ["#0ea5e9", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6"];

// 🧩 Define an interface for your Issue data
interface Issue {
  category: string;
  status: string;
}

const AdminStats: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${BASE_URL}/api/issues`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch");
        const issues = await res.json();
        setData(issues);
      } catch (err) {
        console.error("Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // 📊 Transform data for Categories (Pie Chart)
  const categoryData = Object.values(
    data.reduce((acc: any, curr: Issue) => {
      const cat = curr.category || "Uncategorized";
      acc[cat] = acc[cat] || { name: cat, value: 0 };
      acc[cat].value += 1;
      return acc;
    }, {})
  );

  // 📈 Transform data for Status (Bar Chart)
  const statusData = Object.values(
    data.reduce((acc: any, curr: Issue) => {
      const stat = curr.status || "Pending";
      acc[stat] = acc[stat] || { status: stat, count: 0 };
      acc[stat].count += 1;
      return acc;
    }, {})
  );

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc", py: 5 }}>
      <Container maxWidth="lg">
        {/* ✅ This Stack will now work correctly */}
        <Stack direction="row" alignItems="center" spacing={2} mb={4}>
          <IconButton 
            onClick={() => navigate(-1)} 
            sx={{ bgcolor: "white", boxShadow: 1, "&:hover": { bgcolor: "#f1f5f9" } }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h4" fontWeight={900}>
            CityCare <span style={{ color: "#0ea5e9" }}>Analytics</span>
          </Typography>
        </Stack>

        <Grid container spacing={4}>
          {/* Pie Chart: Issue Categories */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper sx={{ p: 3, borderRadius: 4, height: 400, boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
              <Typography variant="h6" mb={2} fontWeight={700}>Issues by Category</Typography>
              <ResponsiveContainer width="100%" height="90%">
                <PieChart>
                  <Pie 
                    data={categoryData} 
                    innerRadius={60} 
                    outerRadius={80} 
                    paddingAngle={5} 
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={1500}
                  >
                    {categoryData.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          {/* Bar Chart: Resolution Status */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper sx={{ p: 3, borderRadius: 4, height: 400, boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
              <Typography variant="h6" mb={2} fontWeight={700}>Resolution Progress</Typography>
              <ResponsiveContainer width="100%" height="90%">
                <BarChart data={statusData}>
                  <XAxis dataKey="status" />
                  <YAxis allowDecimals={false} />
                  <Tooltip cursor={{ fill: '#f1f5f9' }} />
                  <Bar dataKey="count" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AdminStats;