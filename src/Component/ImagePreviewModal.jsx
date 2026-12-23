import { Box, Typography } from "@mui/material";

export default function ImagePreviewModal({ src, alt = "Image preview" }) {
  return <Box sx={{ display: "grid", placeItems: "center", minHeight: 300, p: 1 }}>
    <Box component="img" src={src} alt={alt} sx={{ maxWidth: "100%", maxHeight: "65vh", objectFit: "contain", borderRadius: 1.5 }} />
    <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>{alt}</Typography>
  </Box>;
}
