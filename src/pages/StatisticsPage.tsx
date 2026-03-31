import { useEffect, useState } from "react";
import { 
  Container, Grid, Paper, Typography, Box, Fade, CircularProgress 
} from "@mui/material";
import { 
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, 
  ResponsiveContainer, Legend 
} from "recharts";
import axios from "axios";

const StatisticsPage = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/issues`);
        setData(res.data);
      } catch (err) {
        console.error("Error fetching stats:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Logic: Counting issues by Category for Pie Chart
  const categoryCounts = data.reduce((acc: any, issue: any) => {
    const cat = issue.category || "Other";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.keys(categoryCounts).map(key => ({
    name: key,
    value: categoryCounts[key]
  }));

  // Logic: Counting issues by Status for Bar Chart
  const statusData = [
    { name: "Pending", count: data.filter(i => i.status === "Pending").length },
    { name: "In Progress", count: data.filter(i => i.status === "In Progress").length },
    { name: "Resolved", count: data.filter(i => i.status === "Resolved").length },
  ];

  const COLORS = ["#38BDF8", "#818CF8", "#F472B6", "#FB923C", "#4ADE80", "#A78BFA"];

  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
      <CircularProgress sx={{ color: '#38BDF8' }} />
    </Box>
  );

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#020617", py: 6, color: "white" }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={800} textAlign="center" mb={6}>
          City <span style={{ color: "#38BDF8" }}>Insights</span> Dashboard
        </Typography>

        <Grid container spacing={4}>
          {/* Chart 1: Category Distribution */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Fade in timeout={1000}>
              <Paper sx={{ p: 4, bgcolor: "#0f172a", borderRadius: 4, border: "1px solid rgba(255,255,255,0.05)" }}>
                <Typography variant="h6" mb={3} sx={{ color: "#94a3b8" }}>Issues by Category</Typography>
                <Box sx={{ height: 350, width: '100%' }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#1e293b", border: "none", borderRadius: "8px", color: "white" }} 
                        itemStyle={{ color: "white" }}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
              </Paper>
            </Fade>
          </Grid>

          {/* Chart 2: Resolution Status */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Fade in timeout={1500}>
              <Paper sx={{ p: 4, bgcolor: "#0f172a", borderRadius: 4, border: "1px solid rgba(255,255,255,0.05)" }}>
                <Typography variant="h6" mb={3} sx={{ color: "#94a3b8" }}>Resolution Status</Typography>
                <Box sx={{ height: 350, width: '100%' }}>
                  <ResponsiveContainer>
                    <BarChart data={statusData}>
                      <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                      <YAxis stroke="#64748b" fontSize={12} />
                      <Tooltip 
                        cursor={{fill: 'rgba(255,255,255,0.05)'}}
                        contentStyle={{ backgroundColor: "#1e293b", border: "none", borderRadius: "8px" }}
                      />
                      <Bar dataKey="count" fill="#38BDF8" radius={[6, 6, 0, 0]} barSize={50} />
                    </BarChart>
                  </ResponsiveContainer>
                </Box>
              </Paper>
            </Fade>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default StatisticsPage;