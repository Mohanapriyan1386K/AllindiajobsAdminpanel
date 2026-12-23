import { useEffect, useState } from "react";
import { Alert, Box, Card, CardContent, CircularProgress, Typography } from "@mui/material";
import { People, Work, Business, Category } from "@mui/icons-material";
import api from "../../Api/api";
import CustomPageHeader from "../../Component/CustomPageHeader";

const metrics = [
  ["Users", "users", People],
  ["Published jobs", "publishedJobs", Work],
  ["Published companies", "publishedCompanies", Business],
  ["Active categories", "activeCategories", Category],
];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/admin/dashboard");
      setData(response.data.data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <Box>
      <CustomPageHeader title="Overview" subtitle="A snapshot of your job marketplace." onRefresh={load} refreshing={loading} />
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {loading && !data ? (
        <Box sx={{ py: 8, textAlign: "center" }}><CircularProgress /></Box>
      ) : (
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: 2 }}>
          {metrics.map(([label, key, Icon]) => (
            <Card key={key} variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                  <Typography color="text.secondary" fontSize={13}>{label}</Typography>
                  <Icon sx={{ color: "primary.main" }} />
                </Box>
                <Typography variant="h4" fontWeight={750}>{data?.[key] ?? "—"}</Typography>
                {key === "users" && <Typography color="text.secondary" variant="caption">{data?.activeUsers ?? 0} active</Typography>}
                {key === "publishedJobs" && <Typography color="text.secondary" variant="caption">of {data?.jobs ?? 0} total jobs</Typography>}
                {key === "publishedCompanies" && <Typography color="text.secondary" variant="caption">of {data?.companies ?? 0} total companies</Typography>}
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
}
