import { useCallback, useEffect, useState } from "react";
import { Alert, Box, TextField } from "@mui/material";
import CustomPageHeader from "../../Component/CustomPageHeader";
import CustomTable from "../../Component/CustomTable";
import { listAdminRecords } from "../../Api/adminApi";

export default function AuditLogsPage() {
  const [rows, setRows] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(""); const [page, setPage] = useState(1); const [total, setTotal] = useState(0); const [entityType, setEntityType] = useState(""); const [action, setAction] = useState("");
  const load = useCallback(async () => { setLoading(true); setError(""); try { const result = await listAdminRecords("/admin/audit-logs", { page, limit: 20, ...(entityType && { entityType }), ...(action && { action }) }); setRows(result.rows); setTotal(result.total); } catch (e) { setError(e.response?.data?.message || "Could not load audit logs."); } finally { setLoading(false); } }, [page, entityType, action]);
  useEffect(() => { load(); }, [load]);
  const columns = [{ field: "action", headerName: "Action" }, { field: "entityType", headerName: "Record type" }, { field: "actorId", headerName: "Admin", render: (r) => r.actorAdminId?.name || r.actorAdminId?.email || r.actorId?.name || r.actorId?.email || "—" }, { field: "entityId", headerName: "Record ID" }, { field: "createdAt", headerName: "Date" }];
  return <Box><CustomPageHeader title="Audit log" subtitle="Read-only history of administrative activity." onRefresh={load} refreshing={loading} extraAction={<><TextField size="small" label="Action filter" value={action} onChange={(e) => { setAction(e.target.value); setPage(1); }} /><TextField size="small" label="Record type" value={entityType} onChange={(e) => { setEntityType(e.target.value); setPage(1); }} /></>} />{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}<CustomTable rows={rows} columns={columns} loading={loading} page={page} pageSize={20} totalRows={total} onPageChange={setPage} tableMinWidth={900} emptyMessage="No audit activity found." /></Box>;
}
