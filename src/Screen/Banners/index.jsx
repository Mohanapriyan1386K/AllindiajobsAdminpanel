import { useCallback, useEffect, useState } from "react";
import { Alert, Box, IconButton, Tooltip } from "@mui/material";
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

export default function BannersPage() {
  const dispatch = useDispatch(); const [rows, setRows] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(""); const [page, setPage] = useState(1); const [total, setTotal] = useState(0); const [q, setQ] = useState(""); const search = useDebouncedValue(q); const [status, setStatus] = useState("");
  const load = useCallback(async () => { setLoading(true); setError(""); try { const result = await listAdminRecords("/admin/banners", { page, limit: 20, ...(search && { q: search }), ...(status && { status }) }); setRows(result.rows); setTotal(result.total); } catch (e) { setError(e.response?.data?.message || "Could not load banners."); } finally { setLoading(false); } }, [page, search, status]);
  useEffect(() => { load(); }, [load]);
  const edit = (banner) => dispatch(openModal({ title: banner ? "Edit banner" : "Add banner", component: "BANNER_FORM", maxWidth: "md", props: { banner, onSaved: load } }));
  const action = async (banner, value, kind = "status") => { try { await changeAdminRecord("/admin/banners", banner._id, value, kind, "banners"); await load(); } catch (e) { setError(e.response?.data?.message || "Banner action failed."); } };
  const preview = (banner) => dispatch(openModal({ title: banner.name || "Banner image", component: "IMAGE_PREVIEW", maxWidth: "md", props: { src: banner.imageUrl, alt: banner.name || "Banner" } }));
  const columns = [
    { field: "name", headerName: "Banner" },
    { field: "imageUrl", headerName: "Image", render: (r) => r.imageUrl ? <Tooltip title="Click to view full banner"><IconButton onClick={() => preview(r)} aria-label={`View ${r.name} image`} sx={{ p: 0.5 }}><Box component="img" src={r.imageUrl} alt={r.name} sx={{ width: 86, height: 48, objectFit: "cover", borderRadius: 1, border: "1px solid #e2e8f0" }} /></IconButton></Tooltip> : "—" },
    { field: "description", headerName: "Description" },
    { field: "clickUrl", headerName: "Click destination", render: (r) => r.clickUrl ? <Box component="a" href={r.clickUrl} target="_blank" rel="noreferrer" sx={{ maxWidth: 220, display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.clickUrl}</Box> : "—" },
    { field: "sortOrder", headerName: "Order" },
    { field: "status", headerName: "Status", render: (r) => <StatusChip value={r.status} /> },
    { field: "actions", headerName: "Actions", render: (r) => <ReusableActionButtons showView={false} onEdit={() => edit(r)} onToggle={() => action(r, r.status === "published" ? "archived" : "published")} toggleTitle={r.status === "published" ? "Archive banner" : "Publish banner"} toggleAction={r.status === "published" ? "archive" : "publish"} onDelete={() => action(r, "delete", "delete")} /> },
  ];
  return <Box><CustomPageHeader title="Banners" subtitle="Manage banner images, descriptions, display order, and tap destinations." onRefresh={load} refreshing={loading} buttonText="Add banner" onButtonClick={() => edit(null)} extraAction={<><ReusableInput name="bannerSearch" label="Search banners" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} sx={{ minWidth: 220 }} /><CustomDropdown name="bannerStatus" label="Status" value={status} options={[{ value: "", label: "All" }, ...["draft", "published", "archived", "deleted"].map((value) => ({ value, label: value }))]} onChange={(value) => { setStatus(value); setPage(1); }} sx={{ width: 150 }} /></>} />{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}<CustomTable rows={rows} columns={columns} loading={loading} page={page} pageSize={20} totalRows={total} onPageChange={setPage} tableMinWidth={1150} emptyMessage="No banners found." /></Box>;
}
