import { useState } from "react";
import { Alert, Box, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import CustomDropdown from "../../Component/CustomDropdown";
import ReusableInput from "../../Component/ReusableInput";
import { closeModal } from "../../Redux/Reducers/modalSlice";
import { createAdminRecord, updateAdminRecord } from "../../Api/adminApi";

export default function IndustryForm({ industry, onSaved }) {
  const dispatch = useDispatch(); const [name, setName] = useState(industry?.name || ""); const [slug, setSlug] = useState(industry?.slug || ""); const [sortOrder, setSortOrder] = useState(industry?.sortOrder ?? 0); const [status, setStatus] = useState(industry?.status || "active"); const [saving, setSaving] = useState(false); const [error, setError] = useState("");
  const submit = async (event) => { event.preventDefault(); setSaving(true); setError(""); const body = { name, slug, sortOrder: Number(sortOrder || 0), status }; try { if (industry?._id) await updateAdminRecord("/admin/categories", industry._id, body); else await createAdminRecord("/admin/categories", { ...body, type: "industry" }); onSaved?.(); dispatch(closeModal()); } catch (e) { setError(e.response?.data?.message || "Could not save industry."); } finally { setSaving(false); } };
  return <Box component="form" onSubmit={submit} sx={{ display: "grid", gap: 2, py: 1 }}>{error && <Alert severity="error">{error}</Alert>}<ReusableInput label="Industry name" required value={name} onChange={(e) => setName(e.target.value)} /><ReusableInput label="URL slug" value={slug} onChange={(e) => setSlug(e.target.value)} /><ReusableInput label="Display order" type="number" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} /><CustomDropdown label="Status" value={status} options={[{ value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }]} onChange={setStatus} /><Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}><Button onClick={() => dispatch(closeModal())}>Cancel</Button><Button type="submit" variant="contained" disabled={saving}>{saving ? "Saving…" : "Save industry"}</Button></Box></Box>;
}
