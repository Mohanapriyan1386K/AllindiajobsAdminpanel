import { Chip } from "@mui/material";

const colors = {
  Active: "success",
  Running: "success",
  Approved: "success",
  Delivered: "success",
  Paid: "success",
  Resolved: "success",
  In: "success",
  Pending: "warning",
  Processing: "info",
  Partial: "info",
  Open: "warning",
  Completed: "info",
  Measurement: "info",
  Rejected: "error",
  Overdue: "error",
  Inactive: "default",
  Billed: "default",
  Out: "default",
};

const normalizedColors = {
  active: "success",
  published: "success",
  draft: "warning",
  archived: "default",
  deleted: "error",
  blocked: "error",
  expired: "default",
  inactive: "default",
  pending: "warning",
  partially_acknowledged: "warning",
  partially_approved: "warning",
  approved: "info",
  rejected: "error",
  dispatched: "info",
  partially_dispatched: "info",
  acknowledged: "success",
  closed: "success",
};

export default function StatusChip({ value }) {
  return (
    <Chip
      label={value || "-"}
      size="small"
      color={colors[value] || normalizedColors[value?.toLowerCase?.()] || "default"}
      variant="outlined"
    />
  );
}
