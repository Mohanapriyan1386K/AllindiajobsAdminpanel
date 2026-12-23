import { useCallback, useEffect, useState } from "react";
import { Alert, Box } from "@mui/material";
import { useDispatch } from "react-redux";
import CustomPageHeader from "../../Component/CustomPageHeader";
import CustomTable from "../../Component/CustomTable";
import StatusChip from "../../Component/StatusChip";
import ReusableActionButtons from "../../Component/ReusableActionButtons";
import { changeAdminRecord, listAdminRecords } from "../../Api/adminApi";
import { openModal } from "../../Redux/Reducers/modalSlice";
import ReusableInput from "../../Component/ReusableInput";
import CustomDropdown from "../../Component/CustomDropdown";
import useDebouncedValue from "../../Hook/useDebouncedValue";

export default function JobsPage() {
  const dispatch = useDispatch(); const [rows, setRows] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(""); const [page, setPage] = useState(1); const [total, setTotal] = useState(0); const [q, setQ] = useState(""); const search = useDebouncedValue(q); const [status, setStatus] = useState("");
  const load = useCallback(async () => { setLoading(true); setError(""); try { const result = await listAdminRecords("/admin/jobs", { page, limit: 20, ...(search && { q: search }), ...(status && { status }) }); setRows(result.rows); setTotal(result.total); } catch (e) { setError(e.response?.data?.message || "Could not load jobs."); } finally { setLoading(false); } }, [page, search, status]);
  useEffect(() => { load(); }, [load]);
  const edit = (job) => dispatch(openModal({ title: job ? "Edit Job" : "Add Job", component: "JOB_FORM", maxWidth: "md", props: { job, onSaved: load } }));
  const action = async (job, value, kind = "status") => { try { await changeAdminRecord("/admin/jobs", job._id, value, kind, "jobs"); await load(); } catch (e) { setError(e.response?.data?.message || "Job action failed."); } };
  const columns = [{ field: "title", headerName: "Job title" }, { field: "companyId", headerName: "Company", render: (r) => r.companyId?.name || "—" }, { field: "categoryId", headerName: "Category", render: (r) => r.categoryId?.name || "—" }, { field: "location", headerName: "Location" }, { field: "status", headerName: "Status", render: (r) => <StatusChip value={r.status} /> }, { field: "actions", headerName: "Actions", render: (r) => <ReusableActionButtons showView={false} onEdit={() => edit(r)} onToggle={() => action(r, r.status === "published" ? "archived" : "published")} toggleTitle={r.status === "published" ? "Archive job" : "Publish job"} toggleAction={r.status === "published" ? "archive" : "publish"} onDelete={() => action(r, "delete", "delete")} /> }];
  return <Box><CustomPageHeader title="Jobs" subtitle="Create, update and publish job posts." onRefresh={load} refreshing={loading} buttonText="Add job" onButtonClick={() => edit(null)} extraAction={<><ReusableInput name="jobSearch" label="Search jobs" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} sx={{ minWidth: 220 }} /><CustomDropdown name="jobStatus" label="Status" value={status} options={[{ value: "", label: "All" }, ...["draft", "published", "archived", "expired"].map((value) => ({ value, label: value }))]} onChange={(value) => { setStatus(value); setPage(1); }} sx={{ width: 150 }} /></>} />{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}<CustomTable rows={rows} columns={columns} loading={loading} page={page} pageSize={20} totalRows={total} onPageChange={setPage} tableMinWidth={1000} /></Box>;
}
