import { Box, IconButton, Tooltip } from "@mui/material";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import ArchiveOutlinedIcon from "@mui/icons-material/ArchiveOutlined";
import PublishOutlinedIcon from "@mui/icons-material/PublishOutlined";
import { theme as appTheme } from "../Constent/Theme";
import { useDispatch } from "react-redux";
import { openModal } from "../Redux/Reducers/modalSlice";

export default function ReusableActionButtons({
  onView,
  onEdit,
  onDelete,
  onPermissions,
  onAddCustomer,
  onPayment,
  onTravelTime,
  onInvoice,
  onToggle,
  toggleTitle = "Change status",
  toggleActive = false,
  toggleAction = "publish",
  record,
  viewTitle = "Record details",
  viewComponent = "RECORD_DETAILS_MODAL",
  showView = true,
  showEdit = true,
  showDelete = true,
  viewMaxWidth = "md",
}) {
  const dispatch = useDispatch();
  const handleView =
    onView ||
    (() =>
      dispatch(
        openModal({
          title: viewTitle,
          component: viewComponent,
          maxWidth: viewMaxWidth,
          props: { record },
        }),
      ));

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 0.5,
      }}
    >
      {onPermissions && (
        <Tooltip title="Permissions">
          <IconButton
            size="small"
            onClick={onPermissions}
            sx={{
              color: "#7C3AED",
              backgroundColor: "#F5F3FF",
              borderRadius: 1.5,
              "&:hover": { backgroundColor: "#EDE9FE" },
            }}
          >
            <AdminPanelSettingsOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
      {onAddCustomer && (
        <Tooltip title="Add customer details">
          <IconButton
            size="small"
            onClick={onAddCustomer}
            sx={{
              color: "#059669",
              backgroundColor: "#ECFDF5",
              borderRadius: 1.5,
              "&:hover": {
                backgroundColor: "#D1FAE5",
                transform: "translateY(-2px)",
              },
              transition: "all 0.2s ease",
            }}
          >
            <PersonAddAltOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}

      {showView && (onView || record) && (
        <Tooltip title="View">
          <IconButton
            size="small"
            onClick={handleView}
            sx={{
              color: "#2563EB",
              backgroundColor: "#EFF6FF",
              borderRadius: 1.5,

              "&:hover": {
                backgroundColor: "#DBEAFE",
                transform: "translateY(-2px)",
              },

              transition: "all 0.2s ease",
            }}
          >
            <VisibilityOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}

      {onPayment && (
        <Tooltip title="Pay purchase">
          <IconButton
            size="small"
            onClick={onPayment}
            sx={{
              color: "#059669",
              backgroundColor: "#ECFDF5",
              borderRadius: 1.5,
              "&:hover": { backgroundColor: "#D1FAE5", transform: "translateY(-2px)" },
              transition: "all 0.2s ease",
            }}
          >
            <PaymentsOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}

      {onInvoice && (
        <Tooltip title="Download invoice">
          <IconButton
            size="small"
            onClick={onInvoice}
            sx={{
              color: "#7C3AED",
              backgroundColor: "#F5F3FF",
              borderRadius: 1.5,
              "&:hover": { backgroundColor: "#EDE9FE", transform: "translateY(-2px)" },
              transition: "all 0.2s ease",
            }}
          >
            <ReceiptLongOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}

      {onTravelTime && (
        <Tooltip title="Travel time">
          <IconButton
            size="small"
            onClick={onTravelTime}
            sx={{
              color: "#0891B2",
              backgroundColor: "#ECFEFF",
              borderRadius: 1.5,
              "&:hover": { backgroundColor: "#CFFAFE", transform: "translateY(-2px)" },
              transition: "all 0.2s ease",
            }}
          >
            <AccessTimeOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}

      {showEdit && (
        <Tooltip title="Edit">
          <IconButton
            size="small"
            onClick={onEdit}
            sx={{
              color: appTheme.primarycolor,
              backgroundColor: appTheme.primarySoft,
              borderRadius: 1.5,

              "&:hover": {
                backgroundColor: appTheme.sidebarActivecolor,
                transform: "translateY(-2px)",
              },

              transition: "all 0.2s ease",
            }}
          >
            <EditOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}

      {onToggle && (
        <Tooltip title={toggleTitle}>
          <IconButton size="small" onClick={onToggle} aria-label={toggleTitle} sx={{ color: appTheme.primarycolor, backgroundColor: appTheme.primarySoft, borderRadius: 1.5, "&:hover": { backgroundColor: appTheme.sidebarActivecolor, transform: "translateY(-2px)" }, transition: "all .2s ease" }}>
            {toggleAction === "archive" || toggleAction === "deactivate" || toggleAction === "block" ? <ArchiveOutlinedIcon fontSize="small" /> : toggleActive ? <ArchiveOutlinedIcon fontSize="small" /> : <PublishOutlinedIcon fontSize="small" />}
          </IconButton>
        </Tooltip>
      )}

      {showDelete && (
        <Tooltip title="Delete">
          <IconButton
            size="small"
            onClick={onDelete}
            sx={{
              color: "#DC2626",
              backgroundColor: "#FEF2F2",
              borderRadius: 1.5,

              "&:hover": {
                backgroundColor: "#FEE2E2",
                transform: "translateY(-2px)",
              },

              transition: "all 0.2s ease",
            }}
          >
            <DeleteOutlineOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
}
