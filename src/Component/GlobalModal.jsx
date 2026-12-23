import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import { useDispatch, useSelector } from "react-redux";
import { closeModal } from "../Redux/Reducers/modalSlice";
import modalRegistry from "./modalRegistry";

const GlobalModal = () => {
  const dispatch = useDispatch();

  const {
    open,
    title,
    component,
    props,
    maxWidth = "sm",
  } = useSelector((state) => state?.modal);

  const handleClose = () => {
    dispatch(closeModal());
  };
  const Component = modalRegistry[component];

  return (
    <Dialog
      open={open}
      maxWidth={maxWidth}
      fullWidth
      sx={{
        "& .MuiBackdrop-root": { backdropFilter: "none", backgroundColor: "rgba(31,20,58,.3)" },
        "& .MuiDialog-paper": { backgroundColor: "#FFFFFF !important", opacity: "1 !important", backdropFilter: "none !important" },
      }}
      PaperProps={{
        sx: {
          height: "80vh",
          backgroundColor: "#FFFFFF !important",
          opacity: "1 !important",
          backdropFilter: "none !important",
          border: "1px solid #E7E5EF",
          borderRadius: 3,
          boxShadow: "0 30px 90px rgba(31,22,58,.22)",
        },
      }}
    >
      {title && (
        <DialogTitle
          component="div"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            pb: 1,
          }}
        >
          <Typography variant="h5">{title}</Typography>
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
      )}
      <DialogContent sx={{ backgroundColor: "#FFFFFF" }}>{Component && <Component {...props} />}</DialogContent>
    </Dialog>
  );
};

export default GlobalModal;
