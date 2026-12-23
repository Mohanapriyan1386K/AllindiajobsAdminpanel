import { Box, Button } from "@mui/material";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

const FilterGridBox = ({ children, onReset, sx = {} }) => {
  return (
    <Box
      sx={{
        p: { xs: 1.5, sm: 2 },
        mb: 2,

        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          md: "repeat(4, 1fr)",
          lg: "repeat(5, 1fr)",
        },
        gap: 2,

        backgroundColor: "#F9FAFB",
        border: "1px solid #E5E7EB",
        borderRadius: "10px",

        boxShadow: `
          0 1px 2px rgba(0, 0, 0, 0.03),
          0 4px 12px rgba(0, 0, 0, 0.04)
        `,

        "& > *": {
          minWidth: 0,
        },

        ...sx,
      }}
    >
      {children}
      {onReset && (
        <Box sx={{ display: "flex", alignItems: "flex-end" }}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<RestartAltIcon sx={{ fontSize: "18px !important" }} />}
            onClick={onReset}
            sx={{
              width: { xs: "100%", sm: "auto" },
              minWidth: 140,
              height: 34,
              px: 1.5,
              py: 0,
              fontSize: 12,
              fontWeight: 600,
              textTransform: "none",
              borderRadius: "8px",
              "& .MuiButton-startIcon": { mr: 0.75 },
            }}
          >
            Reset Filters
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default FilterGridBox;
