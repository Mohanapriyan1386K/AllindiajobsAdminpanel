import { useState } from "react";
import { Alert, Box, Button, CircularProgress, IconButton, Typography } from "@mui/material";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import api from "../Api/api";

export default function CloudinaryImageUpload({ label, resourceType, value = "", onChange, maxSizeMb = 5 }) {
  const [uploading, setUploading] = useState(false); const [error, setError] = useState("");
  const upload = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return setError("Choose an image file.");
    if (file.size > maxSizeMb * 1024 * 1024) return setError(`Image must be ${maxSizeMb} MB or smaller.`);
    setUploading(true); setError("");
    try {
      const signed = await api.post("/admin/media/signature", { resourceType });
      const config = signed.data?.data;
      const body = new FormData();
      body.append("file", file); body.append("api_key", config.apiKey); body.append("timestamp", config.timestamp); body.append("folder", config.folder); body.append("signature", config.signature);
      const response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/upload`, { method: "POST", body });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error?.message || "Cloudinary upload failed.");
      onChange?.(result.secure_url);
    } catch (uploadError) { setError(uploadError.response?.data?.message || uploadError.message || "Could not upload image."); }
    finally { setUploading(false); }
  };

  return <Box sx={{ gridColumn: { sm: "1 / -1" } }}>
    <Typography fontSize={14} fontWeight={500} sx={{ mb: 1 }}>{label}</Typography>
    <Box sx={{ display: "flex", alignItems: "center", gap: 2, p: 1.5, border: "1px dashed #cbd5e1", borderRadius: 2, bgcolor: "#fafaff" }}>
      {value ? <Box component="img" src={value} alt={`${label} preview`} sx={{ width: 72, height: 72, objectFit: "cover", borderRadius: 1.5 }} /> : <Box sx={{ width: 72, height: 72, display: "grid", placeItems: "center", borderRadius: 1.5, bgcolor: "#f1eafe", color: "primary.main" }}><CloudUploadOutlinedIcon /></Box>}
      <Box sx={{ flex: 1 }}><Typography fontWeight={600} fontSize={13}>{value ? "Image uploaded" : "Choose an image to upload"}</Typography><Typography variant="caption" color="text.secondary">PNG, JPG or WEBP up to {maxSizeMb} MB</Typography><Box sx={{ mt: 1 }}><Button component="label" size="small" variant="outlined" disabled={uploading}>{uploading ? <><CircularProgress size={15} sx={{ mr: 1 }} />Uploading…</> : value ? "Replace image" : "Upload image"}<input hidden type="file" accept="image/*" onChange={(event) => { upload(event.target.files?.[0]); event.target.value = ""; }} /></Button></Box></Box>
      {value && <IconButton aria-label={`Remove ${label}`} color="error" onClick={() => onChange?.("")} disabled={uploading}><DeleteOutlineOutlinedIcon /></IconButton>}
    </Box>
    {error && <Alert severity="error" sx={{ mt: 1 }}>{error}</Alert>}
  </Box>;
}
