import { Box } from "@mui/material";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import ReusableInput from "./ReusableInput";
import ReusableButton from "./ReusableButton";

export default function DateRangeInputs({ fromDate, toDate, onFromDate, onToDate, onReset }) {
  return (
    <Box sx={{ display: "contents" }}>
      <ReusableInput
        label="From date"
        type="date"
        value={fromDate}
        max={toDate || undefined}
        onChange={(event) => onFromDate(event.target.value)}
      />
      <ReusableInput
        label="To date"
        type="date"
        value={toDate}
        min={fromDate || undefined}
        onChange={(event) => onToDate(event.target.value)}
      />
      {onReset && (
        <ReusableButton
          title="Reset Filters"
          variant="outlined"
          startIcon={<RestartAltOutlinedIcon fontSize="small" />}
          width="140px"
          size="small"
          sx={{
            borderRadius: "8px",
            fontSize: "13px",
            py: 0.5,
            minHeight: "38px",
            height: "38px",
            alignSelf: "end",
          }}
          onClick={onReset}
        />
      )}
    </Box>
  );
}
