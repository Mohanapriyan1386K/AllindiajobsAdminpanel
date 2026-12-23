import { useCallback, useEffect, useState } from "react";
import { Alert, Box } from "@mui/material";
import { useDispatch } from "react-redux";
import CustomPageHeader from "../../Component/CustomPageHeader";
import CustomTable from "../../Component/CustomTable";
import StatusChip from "../../Component/StatusChip";
import ReusableActionButtons from "../../Component/ReusableActionButtons";
import { listAdminRecords, updateAdminRecord } from "../../Api/adminApi";
import { openModal } from "../../Redux/Reducers/modalSlice";
import ReusableInput from "../../Component/ReusableInput";
import useDebouncedValue from "../../Hook/useDebouncedValue";

export default function AdminAccountsPage() {
  const dispatch = useDispatch(); const [rows, setRows] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(""); const [q, setQ] = useState(""); const search = useDebouncedValue(q); const [page, setPage] = useState(1); const [total, setTotal] = useState(0);
  const load = useCallback(async () => { setLoading(true); setError(""); try { const result = await listAdminRecords("/admin/admins", { page, limit: 20, ...(search && { q: search }) }); setRows(result.rows); setTotal(result.total); } catch (e) { setError(e.response?.data?.message || "Could not load admin accounts."); } finally { setLoading(false); } }, [page, search]);
  useEffect(() => { load(); }, [load]);
  const edit = (admin) => dispatch(openModal({ title: admin ? "Edit Admin" : "Add Admin", component: "ADMIN_ACCOUNT_FORM", maxWidth: "sm", props: { admin, onSaved: load } }));
  const toggle = async (admin) => { try { await updateAdminRecord("/admin/admins", admin._id, { status: admin.status === "active" ? "blocked" : "active" }); await load(); } catch (e) { setError(e.response?.data?.message || "Could not update admin account."); } };
  const columns = [{ field: "name", headerName: "Name" }, { field: "email", headerName: "Email" }, { field: "role", headerName: "Role" }, { field: "status", headerName: "Status", render: (r) => <StatusChip value={r.status} /> }, { field: "lastLoginAt", headerName: "Last login" }, { field: "actions", headerName: "Actions", render: (r) => <ReusableActionButtons showView={false} showDelete={false} onEdit={() => edit(r)} onToggle={() => toggle(r)} toggleTitle={r.status === "active" ? "Block admin" : "Unblock admin"} toggleAction={r.status === "active" ? "block" : "unblock"} /> }];
  return <Box><CustomPageHeader title="Admin accounts" subtitle="Manage panel administrators and access roles." onRefresh={load} refreshing={loading} buttonText="Add admin" onButtonClick={() => edit(null)} extraAction={<ReusableInput name="adminSearch" label="Search admins" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} sx={{ minWidth: 220 }} />} />{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}<CustomTable rows={rows} columns={columns} loading={loading} page={page} pageSize={20} totalRows={total} onPageChange={setPage} tableMinWidth={900} /></Box>;
}
