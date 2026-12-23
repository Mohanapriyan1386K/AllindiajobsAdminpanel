import { useState } from "react";
import { Alert, Box, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import ReusableInput from "../../Component/ReusableInput";
import CustomToggleSwitch from "../../Component/CustomToggleSwitch";
import CloudinaryImageUpload from "../../Component/CloudinaryImageUpload";
import { closeModal } from "../../Redux/Reducers/modalSlice";
import { createAdminRecord, updateAdminRecord } from "../../Api/adminApi";
import api from "../../Api/api";

const blank = { name: "", imageUrl: "", description: "", clickUrl: "", sortOrder: 0 };
export default function BannerForm({ banner, onSaved }) {
  const dispatch = useDispatch();
  const [values, setValues] = useState(banner ? { ...blank, ...banner } : blank);
  const [publish, setPublish] = useState(banner?.status === "published");
  const [saving, setSaving] = useState(false); const [error, setError] = useState("");
  const set = (key, value) => setValues((current) => ({ ...current, [key]: value }));
  const submit = async (event) => {
    event.preventDefault(); setSaving(true); setError("");
    try {
      const payload = { name: values.name.trim(), imageUrl: values.imageUrl.trim(), description: values.description.trim(), clickUrl: values.clickUrl.trim(), sortOrder: Number(values.sortOrder || 0) };
      let id = banner?._id;
      if (id) await updateAdminRecord("/admin/banners", id, payload);
      else { const response = await createAdminRecord("/admin/banners", payload); id = response.data?.data?.banner?._id; }
      if (id) await api.patch(`/admin/banners/${id}/status`, { status: publish ? "published" : "draft" });
      onSaved?.(); dispatch(closeModal());
    } catch (e) { setError(e.response?.data?.message || "Could not save banner."); }
    finally { setSaving(false); }
  };
  return <Box component="form" onSubmit={submit} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2, py: 1 }}>
    {error && <Alert severity="error" sx={{ gridColumn: "1 / -1" }}>{error}</Alert>}
    <ReusableInput label="Banner name" name="bannerName" value={values.name} required onChange={(e) => set("name", e.target.value)} />
    <ReusableInput label="Display order" name="sortOrder" type="number" value={values.sortOrder} inputProps={{ min: 0, step: 1 }} onChange={(e) => set("sortOrder", e.target.value)} />
    <CloudinaryImageUpload label="Banner image" resourceType="banner-image" value={values.imageUrl} onChange={(value) => set("imageUrl", value)} />
    <ReusableInput label="Banner image URL" name="imageUrl" type="url" required value={values.imageUrl} onChange={(e) => set("imageUrl", e.target.value)} sx={{ gridColumn: "1 / -1" }} />
    <ReusableInput label="Description" name="description" multiline minRows={3} value={values.description} onChange={(e) => set("description", e.target.value)} sx={{ gridColumn: "1 / -1" }} />
    <ReusableInput label="Click destination URL" name="clickUrl" type="url" placeholder="https://example.com/page" value={values.clickUrl} onChange={(e) => set("clickUrl", e.target.value)} helperText="When set, the mobile app can open this URL when the banner is tapped." sx={{ gridColumn: "1 / -1" }} />
    <CustomToggleSwitch checked={publish} label={publish ? "Published" : "Save as draft"} onChange={setPublish} />
    <Box sx={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end", gap: 1 }}><Button onClick={() => dispatch(closeModal())}>Cancel</Button><Button type="submit" variant="contained" disabled={saving || !values.imageUrl}>{saving ? "Saving…" : banner?._id ? "Save banner" : "Create banner"}</Button></Box>
  </Box>;
}
