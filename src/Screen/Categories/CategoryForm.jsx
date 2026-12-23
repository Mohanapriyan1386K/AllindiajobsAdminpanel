import { useState } from "react";
import { Alert, Box, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import CustomDropdown from "../../Component/CustomDropdown";
import ReusableInput from "../../Component/ReusableInput";
import { closeModal } from "../../Redux/Reducers/modalSlice";
import { createAdminRecord, updateAdminRecord } from "../../Api/adminApi";

export default function CategoryForm({ category, onSaved }) {
  const dispatch = useDispatch(); const [values, setValues] = useState({ name: category?.name || "", slug: category?.slug || "", type: category?.type || "job", sortOrder: category?.sortOrder ?? 0, status: category?.status || "active" }); const [saving, setSaving] = useState(false); const [error, setError] = useState("");
  const set = (key, value) => setValues((current) => ({ ...current, [key]: value }));
  const submit = async (event) => { event.preventDefault(); setSaving(true); setError(""); try { const payload = { ...values, sortOrder: Number(values.sortOrder || 0) }; if (category?._id) await updateAdminRecord("/admin/categories", category._id, payload); else await createAdminRecord("/admin/categories", payload); onSaved?.(); dispatch(closeModal()); } catch (e) { setError(e.response?.data?.message || "Could not save category."); } finally { setSaving(false); } };
  return <Box component="form" onSubmit={submit} sx={{ display: "grid", gap: 2, py: 1 }}>{error && <Alert severity="error">{error}</Alert>}<ReusableInput label="Category name" required value={values.name} onChange={(e) => set("name", e.target.value)} /><ReusableInput label="URL slug" value={values.slug} onChange={(e) => set("slug", e.target.value)} /><CustomDropdown label="Type" required value={values.type} options={[{ value: "job", label: "Job" }, { value: "industry", label: "Industry" }]} onChange={(v) => set("type", v)} /><ReusableInput label="Display order" type="number" value={values.sortOrder} onChange={(e) => set("sortOrder", e.target.value)} /><CustomDropdown label="Status" value={values.status} options={[{ value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }]} onChange={(v) => set("status", v)} /><Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}><Button onClick={() => dispatch(closeModal())}>Cancel</Button><Button type="submit" variant="contained" disabled={saving}>{saving ? "Saving…" : "Save category"}</Button></Box></Box>;
}
