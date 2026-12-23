import { clearAuthSession } from "../Api/authSession";

export const isAuthenticated = () => String(localStorage.getItem("acesstoken") || "").startsWith("adm.");
export const signOut = () => clearAuthSession();
