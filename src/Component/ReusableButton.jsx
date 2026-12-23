import { Button, CircularProgress } from "@mui/material";
import { theme as appTheme } from "../Constent/Theme";

const ReusableButton = ({
  title,
  onClick,
  type = "button",
  variant = "contained",
  color = "primary", 
  fullWidth = false,
  disabled = false,
  loading = false,
  startIcon,
  endIcon,
  size = "medium",
  width = "100%",
  bg,
  textColor,
  sx = {},
  ...props
}) => {
  const contained = variant === "contained";
  const isError = color === "error";
  const brandColor = isError ? appTheme.accent : appTheme.primaryButtoncolor;
  const brandHover = isError ? appTheme.accentHover : appTheme.primaryButtoncolorHover;
  const buttonBackground = bg ?? (contained ? brandColor : "transparent");
  const buttonColor = textColor ?? (contained ? "#fff" : brandColor);
  const hoverBackground = isError ? appTheme.accentSoft : appTheme.primarySoft;

  return (
    <Button
      type={type}
      variant={variant}
      color={color}
      fullWidth={fullWidth}
      disabled={disabled || loading}
      onClick={onClick}
      startIcon={!loading ? startIcon : null}
      endIcon={!loading ? endIcon : null}
      size={size}
      sx={{
        textTransform: "inherit",
        borderRadius: "10px",
        fontSize: "15px",
        fontWeight: 600,
        py: 1,
        width,
        boxShadow: "none",

        // Dynamic colors
        backgroundColor: buttonBackground,
        color: buttonColor,
        borderColor: variant === "outlined" ? buttonColor : undefined,

        "&:hover": {
          backgroundColor: contained
            ? (bg ? buttonBackground : brandHover)
            : hoverBackground,
          borderColor: variant === "outlined" ? buttonColor : undefined,
          boxShadow: contained
            ? `0 4px 12px ${appTheme.primaryShadow}`
            : "none",
        },

        ...sx,
      }}
      {...props}
    >
      {loading ? (
        <CircularProgress size={22} color="inherit" />
      ) : (
        title
      )}
    </Button>
  );
};

export default ReusableButton;
