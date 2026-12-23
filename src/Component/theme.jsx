import { createTheme } from "@mui/material/styles";
import { theme as appTheme } from "../Constent/Theme";

const theme = createTheme({
  typography: {
    fontFamily: "var(--app-font-family)",
  },
  palette: {
    background: { default: "#F5F3FB", paper: "rgba(255,255,255,0.78)" },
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
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#F5F3FB",
          backgroundImage: "radial-gradient(ellipse at 10% 4%, rgba(196,181,253,.33), transparent 34%), radial-gradient(ellipse at 92% 15%, rgba(221,214,254,.3), transparent 32%), linear-gradient(145deg, #F8F7FC 0%, #F1F3FA 100%)",
          backgroundAttachment: "fixed",
          color: "#1D1B2A",
        },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiCard: {
      styleOverrides: {
        root: {
          background: "rgba(255,255,255,.68)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(255,255,255,.9)",
          boxShadow: "0 14px 38px rgba(43,31,78,.065)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "var(--app-input-border-radius)",
          textTransform: "none",
          fontWeight: 600,
          boxShadow: "none",
          transition: "transform .18s ease, box-shadow .18s ease, background-color .18s ease",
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
          backgroundColor: "rgba(255,255,255,.76)",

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
