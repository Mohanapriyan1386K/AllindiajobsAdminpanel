import { useState } from "react";
import { Alert, Box, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import CustomDropdown from "../../Component/CustomDropdown";
import ReusableInput from "../../Component/ReusableInput";
import { closeModal } from "../../Redux/Reducers/modalSlice";
import { createAdminRecord, updateAdminRecord } from "../../Api/adminApi";

export default function AdminAccountForm({ admin, onSaved }) {
  const dispatch = useDispatch(); const [values, setValues] = useState({ name: admin?.name || "", email: admin?.email || "", password: "", role: admin?.role || "admin" }); const [saving, setSaving] = useState(false); const [error, setError] = useState("");
  const set = (key, value) => setValues((current) => ({ ...current, [key]: value }));
  const submit = async (event) => { event.preventDefault(); setSaving(true); setError(""); const body = { ...values }; if (admin?._id && !body.password) delete body.password; try { if (admin?._id) await updateAdminRecord("/admin/admins", admin._id, body); else await createAdminRecord("/admin/admins", body); onSaved?.(); dispatch(closeModal()); } catch (e) { setError(e.response?.data?.message || "Could not save admin account."); } finally { setSaving(false); } };
  return <Box component="form" onSubmit={submit} sx={{ display: "grid", gap: 2, py: 1 }}>{error && <Alert severity="error">{error}</Alert>}<ReusableInput label="Admin name" required value={values.name} onChange={(e) => set("name", e.target.value)} /><ReusableInput label="Email" type="email" required value={values.email} onChange={(e) => set("email", e.target.value)} /><ReusableInput label={admin ? "New password (optional)" : "Password"} type="password" required={!admin} helperText="Password must contain at least 12 characters." value={values.password} onChange={(e) => set("password", e.target.value)} /><CustomDropdown label="Role" value={values.role} options={[{ value: "admin", label: "Admin" }, { value: "super_admin", label: "Super Admin" }]} onChange={(value) => set("role", value)} /><Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}><Button onClick={() => dispatch(closeModal())}>Cancel</Button><Button type="submit" variant="contained" disabled={saving}>{saving ? "Saving…" : "Save admin"}</Button></Box></Box>;
}
