import { Box } from "@mui/material";

function MainLayoutWrapper({ children, sx = {} }) {
  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        minHeight: "calc(100vh - 72px)",
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 2.5, sm: 3, md: 4 },
        bgcolor: "transparent",
        ...sx,
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 1600,
          mx: "auto",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

export default MainLayoutWrapper;
