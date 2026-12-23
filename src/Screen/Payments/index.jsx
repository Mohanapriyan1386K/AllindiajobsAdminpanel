import { useCallback, useEffect, useState } from "react";
import { Alert, Box, Chip, MenuItem, TextField, Typography } from "@mui/material";
import CustomPageHeader from "../../Component/CustomPageHeader";
import CustomTable from "../../Component/CustomTable";
import ReusableInput from "../../Component/ReusableInput";
import api from "../../Api/api";

const money = (paise) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format((Number(paise) || 0) / 100);
export default function PaymentsPage() {
  const [rows, setRows] = useState([]); const [page, setPage] = useState(1); const [total, setTotal] = useState(0); const [revenue, setRevenue] = useState(0); const [q, setQ] = useState(""); const [status, setStatus] = useState(""); const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const load = useCallback(async () => { setLoading(true); setError(""); try { const { data } = await api.get("/admin/payments", { params: { page, limit: 20, ...(q && { q }), ...(status && { status }) } }); setRows(data.data.items || []); setTotal(data.pagination?.total || 0); setRevenue(data.data.revenuePaise || 0); } catch (e) { setError(e.response?.data?.message || "Could not load payments."); } finally { setLoading(false); } }, [page, q, status]);
  useEffect(() => { load(); }, [load]);
  const columns = [{ field: "user", headerName: "User", render: (r) => r.userId?.name || "—" }, { field: "email", headerName: "Email", render: (r) => r.userId?.email || "—" }, { field: "amountPaise", headerName: "Amount", render: (r) => money(r.amountPaise) }, { field: "status", headerName: "Status", render: (r) => <Chip size="small" label={r.status} color={r.status === "paid" ? "success" : r.status === "failed" ? "error" : "default"} /> }, { field: "razorpayOrderId", headerName: "Order ID" }, { field: "razorpayPaymentId", headerName: "Payment ID" }, { field: "createdAt", headerName: "Created" }, { field: "paidAt", headerName: "Paid at" }];
  return <Box><CustomPageHeader title="Payments" subtitle="One-time premium company directory purchases." onRefresh={load} refreshing={loading} extraAction={<><ReusableInput label="" name="paymentSearch" placeholder="Search user or payment ID" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} sx={{ minWidth: 220 }} /><TextField select size="small" label="Status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} sx={{ width: 150 }}>{["", "created", "paid", "failed", "refunded"].map((v) => <MenuItem key={v || "all"} value={v}>{v || "All statuses"}</MenuItem>)}</TextField></>} />{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}<Typography sx={{ mb: 1.5 }} color="text.secondary">Total captured revenue: <strong>{money(revenue)}</strong></Typography><CustomTable rows={rows} columns={columns} loading={loading} page={page} pageSize={20} totalRows={total} onPageChange={setPage} tableMinWidth={1200} emptyMessage="No payments found." /></Box>;
}
