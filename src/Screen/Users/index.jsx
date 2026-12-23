import { useCallback, useEffect, useState } from "react";
import { Alert, Box, MenuItem, TextField } from "@mui/material";
import CustomPageHeader from "../../Component/CustomPageHeader";
import CustomTable from "../../Component/CustomTable";
import StatusChip from "../../Component/StatusChip";
import ReusableActionButtons from "../../Component/ReusableActionButtons";
import { changeAdminRecord, listAdminRecords } from "../../Api/adminApi";

export default function UsersPage() {
  const [rows, setRows] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(""); const [page, setPage] = useState(1); const [total, setTotal] = useState(0); const [q, setQ] = useState(""); const [status, setStatus] = useState("");
  const load = useCallback(async () => { setLoading(true); setError(""); try { const result = await listAdminRecords("/admin/users", { page, limit: 20, ...(q && { q }), ...(status && { status }) }); setRows(result.rows); setTotal(result.total); } catch (e) { setError(e.response?.data?.message || "Could not load users."); } finally { setLoading(false); } }, [page, q, status]);
  useEffect(() => { load(); }, [load]);
  const toggleStatus = async (row) => { try { await changeAdminRecord("/admin/users", row._id, row.status === "blocked" ? "active" : "blocked", "status", "users"); await load(); } catch (e) { setError(e.response?.data?.message || "Could not update user status."); } };
  const columns = [{ field: "name", headerName: "Name" }, { field: "email", headerName: "Email" }, { field: "role", headerName: "Role" }, { field: "status", headerName: "Status", render: (r) => <StatusChip value={r.status} /> }, { field: "lastLoginAt", headerName: "Last login" }, { field: "createdAt", headerName: "Joined" }, { field: "actions", headerName: "Actions", render: (r) => <ReusableActionButtons showView={false} showEdit={false} showDelete={false} onToggle={() => toggleStatus(r)} toggleTitle={r.status === "blocked" ? "Unblock user" : "Block user"} toggleAction={r.status === "blocked" ? "unblock" : "block"} /> }];
  return <Box><CustomPageHeader title="Users" subtitle="Find users and manage account access." onRefresh={load} refreshing={loading} extraAction={<><TextField size="small" label="Search name or email" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} /><TextField select size="small" label="Status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} sx={{ width: 140 }}><MenuItem value="">All</MenuItem>{["active", "blocked", "deleted"].map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}</TextField></>} />{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}<CustomTable rows={rows} columns={columns} loading={loading} page={page} pageSize={20} totalRows={total} onPageChange={setPage} tableMinWidth={900} emptyMessage="No users found." /></Box>;
}
