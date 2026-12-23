import { useCallback, useEffect, useState } from "react";
import { Alert, Box, MenuItem, TextField } from "@mui/material";
import { useDispatch } from "react-redux";
import CustomPageHeader from "../../Component/CustomPageHeader";
import CustomTable from "../../Component/CustomTable";
import StatusChip from "../../Component/StatusChip";
import ReusableActionButtons from "../../Component/ReusableActionButtons";
import { changeAdminRecord, listAdminRecords } from "../../Api/adminApi";
import { openModal } from "../../Redux/Reducers/modalSlice";

export default function CategoriesPage() {
  const dispatch = useDispatch(); const [rows, setRows] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(""); const [type, setType] = useState("");
  const load = useCallback(async () => { setLoading(true); setError(""); try { const result = await listAdminRecords("/admin/categories", { ...(type && { type }) }); setRows(result.rows); } catch (e) { setError(e.response?.data?.message || "Could not load categories."); } finally { setLoading(false); } }, [type]);
  useEffect(() => { load(); }, [load]);
  const edit = (category) => dispatch(openModal({ title: category ? "Edit Category" : "Add Category", component: "CATEGORY_FORM", props: { category, onSaved: load } }));
  const action = async (row, value, kind = "status") => { try { await changeAdminRecord("/admin/categories", row._id, value, kind, "categories"); await load(); } catch (e) { setError(e.response?.data?.message || "Category action failed."); } };
  const columns = [{ field: "name", headerName: "Category name" }, { field: "slug", headerName: "Slug" }, { field: "type", headerName: "Type" }, { field: "sortOrder", headerName: "Order" }, { field: "status", headerName: "Status", render: (r) => <StatusChip value={r.status} /> }, { field: "actions", headerName: "Actions", render: (r) => <ReusableActionButtons showView={false} onEdit={() => edit(r)} onToggle={() => action(r, r.status === "active" ? "inactive" : "active")} toggleTitle={r.status === "active" ? "Deactivate category" : "Activate category"} toggleAction={r.status === "active" ? "deactivate" : "activate"} onDelete={() => action(r, "delete", "delete")} /> }];
  return <Box><CustomPageHeader title="Categories" subtitle="Manage job categories and company industries." onRefresh={load} refreshing={loading} buttonText="Add category" onButtonClick={() => edit(null)} extraAction={<TextField select size="small" label="Type" value={type} onChange={(e) => setType(e.target.value)} sx={{ width: 160 }}><MenuItem value="">All types</MenuItem><MenuItem value="job">Job</MenuItem><MenuItem value="industry">Industry</MenuItem></TextField>} />{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}<CustomTable rows={rows} columns={columns} loading={loading} tableMinWidth={760} emptyMessage="No categories found." /></Box>;
}
