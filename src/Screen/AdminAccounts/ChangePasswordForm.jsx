import { useState } from "react";
import { Alert, Box, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import api from "../../Api/api";
import ReusableInput from "../../Component/ReusableInput";
import { closeModal } from "../../Redux/Reducers/modalSlice";

const blank = { currentPassword: "", newPassword: "", confirmPassword: "" };

export default function ChangePasswordForm() {
  const dispatch = useDispatch();
  const [values, setValues] = useState(blank);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const set = (name) => (event) => setValues((current) => ({ ...current, [name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (values.newPassword.length < 12) return setError("New password must contain at least 12 characters.");
    if (values.newPassword !== values.confirmPassword) return setError("New password and confirmation do not match.");
    setSaving(true);
    try {
      const response = await api.patch("/admin/me/password", values);
      const result = response.data?.data;
      if (result?.token) localStorage.setItem("acesstoken", result.token);
      if (result?.user) localStorage.setItem("adminUser", JSON.stringify(result.user));
      setValues(blank);
      setSuccess("Password changed. Other admin sessions have been signed out.");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not change password.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box component="form" onSubmit={submit} sx={{ display: "grid", gap: 2, py: 1 }}>
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}
      {!success && <>
        <ReusableInput label="Current password" name="currentPassword" type="password" autoComplete="current-password" required value={values.currentPassword} onChange={set("currentPassword")} />
        <ReusableInput label="New password" name="newPassword" type="password" autoComplete="new-password" required helperText="Use at least 12 characters." value={values.newPassword} onChange={set("newPassword")} />
        <ReusableInput label="Confirm new password" name="confirmPassword" type="password" autoComplete="new-password" required value={values.confirmPassword} onChange={set("confirmPassword")} />
      </>}
      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
        <Button onClick={() => dispatch(closeModal())}>{success ? "Done" : "Cancel"}</Button>
        {!success && <Button type="submit" variant="contained" disabled={saving}>{saving ? "Updating…" : "Update password"}</Button>}
      </Box>
    </Box>
  );
}
