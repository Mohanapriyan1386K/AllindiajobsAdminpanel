import { Box, Tooltip, Typography } from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import ReusableButton from "./ReusableButton";
import { theme } from "../Constent/Theme";

const CustomPageHeader = ({
  title,
  subtitle,
  buttonText,
  buttonIcon,
  onButtonClick,
  onRefresh,
  refreshing = false,
  refreshDisabled = false,
  refreshUnavailable = "",
  secondaryButtonText,
  onSecondaryButtonClick,
  extraAction,
}) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "#172033" }}>
            {title}
          </Typography>
          {subtitle && (
            <Typography color="text.secondary" fontSize={13}>
              {subtitle}
            </Typography>
          )}
        </Box>

        <Box
          sx={{ display: "flex", gap: 1, flexWrap: "wrap", alignItems: "center" }}
        >
        {(onRefresh || refreshUnavailable) && (
          <Tooltip
            title={
              refreshUnavailable ||
              (refreshDisabled
                ? "Select a site before refreshing"
                : "Reload current records")
            }
          >
            <span>
              <ReusableButton
                title={refreshing ? "Refreshing..." : "Refresh"}
                onClick={onRefresh}
                disabled={
                  refreshing || refreshDisabled || Boolean(refreshUnavailable)
                }
                startIcon={<RefreshIcon />}
                variant="outlined"
                width="auto"
              />
            </span>
          </Tooltip>
        )}
        {buttonText && (
          <>
            {secondaryButtonText && (
              <ReusableButton
                title={secondaryButtonText}
                onClick={onSecondaryButtonClick}
                variant="outlined"
                width="auto"
              />
            )}
            <ReusableButton
              title={buttonText}
              onClick={onButtonClick}
              width="250px"
              bg={`${theme?.primarycolor}`}
              textColor="#fff"
              startIcon={buttonIcon}
            />
          </>
        )}
        </Box>
      </Box>
      {extraAction && (
        <Box
          sx={{
            mt: 2,
            p: 1.5,
            display: "flex",
            justifyContent: "flex-start",
            gap: 1.5,
            flexWrap: "wrap",
            alignItems: "center",
            border: "1px solid rgba(255,255,255,.92)",
            borderRadius: 3,
            backgroundColor: "rgba(255,255,255,.54)",
            backdropFilter: "blur(18px)",
            boxShadow: "0 10px 30px rgba(44,32,82,.045)",
          }}
        >
          {extraAction}
        </Box>
      )}
    </Box>
  );
};

export default CustomPageHeader;
