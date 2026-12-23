import { createTheme } from "@mui/material/styles";
import { theme as appTheme } from "../Constent/Theme";

const theme = createTheme({
  typography: {
    fontFamily: "var(--app-font-family)",
  },
  palette: {
    primary: {
      main: appTheme.primarycolor,
          dark: appTheme.primaryHover,
      light: appTheme.primarySoft,
      contrastText: "#ffffff",
    },
    error: {
      main: appTheme.accent,
      dark: appTheme.accentHover,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "var(--app-input-border-radius)",
          textTransform: "none",
          fontWeight: 600,
          boxShadow: "none",
        },
        containedPrimary: {
          "&:hover": {
            boxShadow: `0 4px 12px ${appTheme.primaryShadow}`,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: "10px",
          backgroundColor: "#fff",

          "& fieldset": {
            borderColor: "#D1D5DB",
          },

          "&:hover fieldset": {
            borderColor: appTheme.primarycolor,
          },

          "&.Mui-focused fieldset": {
            borderColor: appTheme.primarycolor,
            borderWidth: 2,
          },
        },
        input: {
          fontSize: "14px",
          padding: "12px 14px",
        },
      },
    },
  },
});

export default theme;
