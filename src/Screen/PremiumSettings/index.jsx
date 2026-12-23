import { useEffect, useState } from "react";
import { Alert, Box, Card, CardContent, CircularProgress, Stack, Typography } from "@mui/material";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import api from "../../Api/api";
import CustomPageHeader from "../../Component/CustomPageHeader";
import ReusableInput from "../../Component/ReusableInput";
import CustomToggleSwitch from "../../Component/CustomToggleSwitch";
import ReusableButton from "../../Component/ReusableButton";

export default function PremiumSettingsPage() {
  const [form, setForm] = useState({ title: "", amount: "", active: true });
  const [loading, setLoading] = useState(true); const [saving, setSaving] = useState(false); const [error, setError] = useState(""); const [notice, setNotice] = useState("");
  const load = async () => { setLoading(true); setError(""); try { const { data } = await api.get("/admin/premium/offer"); setForm({ title: data.data.title, amount: String(data.data.amount), active: data.data.active }); } catch (e) { setError(e.response?.data?.message || "Could not load premium offer settings."); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const save = async (event) => { event.preventDefault(); setSaving(true); setError(""); setNotice(""); try { const { data } = await api.patch("/admin/premium/offer", { title: form.title.trim(), amount: Number(form.amount), active: form.active }); setForm({ title: data.data.title, amount: String(data.data.amount), active: data.data.active }); setNotice("Premium offer settings saved."); } catch (e) { setError(e.response?.data?.message || "Could not save premium offer settings."); } finally { setSaving(false); } };
  return <Box><CustomPageHeader title="Premium offer" subtitle="Set the one-time price and control whether users can purchase company directory access." onRefresh={load} refreshing={loading} />{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}{notice && <Alert severity="success" sx={{ mb: 2 }}>{notice}</Alert>}{loading ? <Box sx={{ py: 8, textAlign: "center" }}><CircularProgress /></Box> : <Card variant="outlined" sx={{ maxWidth: 680, borderRadius: 3 }}><CardContent component="form" onSubmit={save} sx={{ p: { xs: 2, sm: 3 } }}><Stack spacing={2.5}><Box sx={{ display: "flex", alignItems: "center", gap: 1 }}><WorkspacePremiumIcon color="primary" /><Typography variant="h6" fontWeight={700}>Company directory access</Typography></Box><ReusableInput label="Offer name" name="title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /><ReusableInput label="One-time amount (₹)" name="amount" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} inputProps={{ min: 1, step: "0.01" }} required /><Typography variant="body2" color="text.secondary">A successful purchase grants lifetime access. Amount updates apply to new orders; existing payment records keep their original amount.</Typography><CustomToggleSwitch checked={form.active} onChange={(active) => setForm({ ...form, active })} activeLabel="Purchases enabled" inactiveLabel="Purchases paused" /><Box><ReusableButton title="Save offer" type="submit" loading={saving} width="160px" /></Box></Stack></CardContent></Card>}</Box>;
}
