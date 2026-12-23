import { Box, IconButton, Typography } from "@mui/material";
import Close from "@mui/icons-material/Close";
import { useDispatch } from "react-redux";
import { closeModal } from "../Redux/Reducers/modalSlice";

export default function ImagePreviewModal({ src, alt = "Image preview" }) {
  const dispatch = useDispatch();
  return <Box sx={{ display: "grid", placeItems: "center", minHeight: 300, p: 1 }}>
    <IconButton aria-label="Close image preview" onClick={() => dispatch(closeModal())} sx={{ position: "absolute", top: 8, right: 8 }}><Close /></IconButton>
    <Box component="img" src={src} alt={alt} sx={{ maxWidth: "100%", maxHeight: "65vh", objectFit: "contain", borderRadius: 1.5 }} />
    <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>{alt}</Typography>
  </Box>;
}
