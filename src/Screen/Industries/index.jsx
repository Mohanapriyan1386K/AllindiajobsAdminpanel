import { useCallback, useEffect, useState } from "react";
import { Alert, Box } from "@mui/material";
import { useDispatch } from "react-redux";
import CustomPageHeader from "../../Component/CustomPageHeader";
import CustomTable from "../../Component/CustomTable";
import StatusChip from "../../Component/StatusChip";
import ReusableActionButtons from "../../Component/ReusableActionButtons";
import { changeAdminRecord, listAdminRecords } from "../../Api/adminApi";
import { openModal } from "../../Redux/Reducers/modalSlice";

export default function IndustriesPage() {
  const dispatch = useDispatch(); const [rows, setRows] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const load = useCallback(async () => { setLoading(true); setError(""); try { const result = await listAdminRecords("/admin/categories", { type: "industry" }); setRows(result.rows); } catch (e) { setError(e.response?.data?.message || "Could not load industries."); } finally { setLoading(false); } }, []);
  useEffect(() => { load(); }, [load]);
  const edit = (industry) => dispatch(openModal({ title: industry ? "Edit Industry" : "Add Industry", component: "INDUSTRY_FORM", maxWidth: "sm", props: { industry, onSaved: load } }));
  const act = async (industry, value, kind = "status") => { try { await changeAdminRecord("/admin/categories", industry._id, value, kind, "categories"); await load(); } catch (e) { setError(e.response?.data?.message || "Industry action failed."); } };
  const columns = [{ field: "name", headerName: "Industry" }, { field: "slug", headerName: "Slug" }, { field: "sortOrder", headerName: "Display order" }, { field: "status", headerName: "Status", render: (r) => <StatusChip value={r.status} /> }, { field: "actions", headerName: "Actions", render: (r) => <ReusableActionButtons showView={false} onEdit={() => edit(r)} onToggle={() => act(r, r.status === "active" ? "inactive" : "active")} toggleTitle={r.status === "active" ? "Deactivate industry" : "Activate industry"} toggleAction={r.status === "active" ? "deactivate" : "activate"} onDelete={() => act(r, "delete", "delete")} /> }];
  return <Box><CustomPageHeader title="Industries" subtitle="Manage company industry options shown in the company form." onRefresh={load} refreshing={loading} buttonText="Add industry" onButtonClick={() => edit(null)} />{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}<CustomTable rows={rows} columns={columns} loading={loading} tableMinWidth={700} emptyMessage="No industries yet. Add an industry to make it available in Company forms." /></Box>;
}
