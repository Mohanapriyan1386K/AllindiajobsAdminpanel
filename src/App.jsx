import { ThemeProvider } from "@mui/material/styles";
import theme from "./Component/theme";
import AppRouter from "./Router/AppRouter";
import GlobalModal from "./Component/GlobalModal";

export default function App() {
  return <ThemeProvider theme={theme}><AppRouter /><GlobalModal /></ThemeProvider>;
}
