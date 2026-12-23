import React from "react";
import {
  Box,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import { theme } from "../Constent/Theme";

const ReusableInput = React.memo(({
  label,
  placeholder,
  type = "text",
  name,
  value = "",
  onChange,
  onBlur,
  error = false,
  helperText = "",
  disabled = false,
  required = false,
  fullWidth = true,
  size = "medium",
  variant = "outlined",
  sx = {},
  labelSx = {},
  InputProps,
  slotProps,
  ...props
}) => {
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const hasCustomPasswordToggle = Boolean(InputProps?.endAdornment);
  const showPasswordToggle = type === "password" && !hasCustomPasswordToggle;
  const inputType = showPasswordToggle && passwordVisible ? "text" : type;

  const resolvedInputProps = showPasswordToggle
    ? {
        ...InputProps,
        endAdornment: (
          <InputAdornment position="end">
            <IconButton
              type="button"
              aria-label={passwordVisible ? "Hide password" : "Show password"}
              title={passwordVisible ? "Hide password" : "Show password"}
              onClick={() => setPasswordVisible((visible) => !visible)}
              onMouseDown={(event) => event.preventDefault()}
              edge="end"
              size="small"
              sx={{ color: passwordVisible ? theme?.primarycolor : "#70838F" }}
            >
              {passwordVisible ? (
                <VisibilityOffOutlinedIcon fontSize="small" />
              ) : (
                <VisibilityOutlinedIcon fontSize="small" />
              )}
            </IconButton>
          </InputAdornment>
        ),
      }
    : InputProps;

  return (
    <Box>
      {label && (
        <Typography
          component="label"
          htmlFor={name}
          sx={{
            mb: 1,
            display: "block",
            fontSize: "14px",
            fontWeight: 500,
            color: "#010c1d",
            ...labelSx,
          }}
        >
          {label}

          {required && (
            <Box component="span" sx={{ color: "error.main", ml: 0.5 }}>
              *
            </Box>
          )}
        </Typography>
      )}

      <TextField
        id={name}
        placeholder={placeholder}
        type={inputType}
        name={name}
        value={value ?? ""}
        onChange={onChange}
        onBlur={onBlur}
        error={error}
        helperText={helperText}
        disabled={disabled}
        required={required}
        fullWidth={fullWidth}
        size={size}
        variant={variant}
        InputProps={resolvedInputProps}
        slotProps={{
          ...slotProps,
          input: {
            ...slotProps?.input,
            ...resolvedInputProps,
          },
        }}
        autoComplete="off"
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "var(--app-input-border-radius)",
            backgroundColor: "rgba(255,255,255,.72)",
            backdropFilter: "blur(8px)",
            minHeight: "38px",

            "& fieldset": {
              borderColor: "#D1D5DB",
            },

            "&:hover fieldset": {
              borderColor: `${theme?.primarycolor}`,
            },

            "&.Mui-focused fieldset": {
              borderColor: `${theme?.primaryHover}`,
              borderWidth: 2,
            },
          },

          "& .MuiInputBase-input": {
            fontSize: "14px",
            padding: "8px 12px",
          },

          ...sx,
        }}
        {...props}
      />
    </Box>
  );
});

export default ReusableInput;
