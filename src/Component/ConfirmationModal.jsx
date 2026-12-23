import { Box, Typography } from "@mui/material";
import { useState } from "react";
import ReusableInput from "./ReusableInput";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import { useDispatch } from "react-redux";
import { closeModal } from "../Redux/Reducers/modalSlice";
import ReusableButton from "./ReusableButton";
import CustomDropdown from "./CustomDropdown";

const ConfirmationModal = ({
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  inputLabel,
  inputRequired = false,
  selectLabel,
  selectOptions = [],
  selectedValue = "",
  selectionRequired = false,
}) => {
  const dispatch = useDispatch();
  const [inputValue, setInputValue] = useState("");
  const [selection, setSelection] = useState(selectedValue);
  const handleClose = () => dispatch(closeModal());
  const handleConfirm = () => {
    if (inputRequired && !inputValue.trim()) return;
    if (selectionRequired && !selection) return;
    onConfirm?.(inputValue.trim(), selection);
    handleClose();
  };

  return (
    <Box
      sx={{
        textAlign: "center",
      }}
    >
      <Box
        sx={{
          width: 72,
          height: 72,
          mx: "auto",
          mb: 2,
          borderRadius: "50%",
          bgcolor: "warning.light",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WarningAmberRoundedIcon sx={{ fontSize: 40, color: "warning.dark" }} />
      </Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Confirmation
      </Typography>
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ mb: inputLabel || selectLabel ? 3 : 4 }}
      >
        {message}
      </Typography>
      {inputLabel && (
        <ReusableInput
          label={inputLabel}
          required={inputRequired}
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
        />
      )}
      {selectLabel && (
        <Box sx={{ mb: 3, textAlign: "left" }}>
          <CustomDropdown
            label={selectLabel}
            required={selectionRequired}
            value={selection}
            options={selectOptions}
            onChange={setSelection}
          />
        </Box>
      )}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 2,
        }}
      >
        <ReusableButton
          title={cancelText}
          variant="outlined"
          textColor="#475569"
          bg="transparent"
          onClick={handleClose}
        />

        <ReusableButton
          title={confirmText}
          variant="contained"
          color="error"
          onClick={handleConfirm}
        />
      </Box>
    </Box>
  );
};

export default ConfirmationModal;
