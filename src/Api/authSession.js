import axios from "axios";

const REFRESH_COOKIE = "refreshToken";

export const getRefreshToken = () => {
  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${REFRESH_COOKIE}=`));
  return cookie
    ? decodeURIComponent(cookie.split("=").slice(1).join("="))
    : null;
};

export const setRefreshToken = (token) => {
  if (!token) return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  // Keep the refresh token across browser restarts. Explicit logout clears it.
  document.cookie = `${REFRESH_COOKIE}=${encodeURIComponent(token)}; Max-Age=2592000; Path=/; SameSite=Strict${secure}`;
};

export const clearAuthSession = () => {
  ["acesstoken", "userData", "token", "adminUser", "firebaseRefreshToken"].forEach((key) => {
    localStorage.removeItem(key);
    // Remove credentials written by older builds as well.
    sessionStorage.removeItem(key);
  });
  document.cookie = `${REFRESH_COOKIE}=; Max-Age=0; Path=/; SameSite=Strict`;
};

export const storeAuthTokens = (
  responseData,
  existingUserData = responseData,
) => {
  const payload = responseData?.data || responseData;
  const tokens = payload?.tokens || payload;
  const accessToken =
    tokens?.access?.token || tokens?.accessToken || payload?.accessToken;
  if (!accessToken) return null;

  const safeTokens = { ...tokens };
  if (safeTokens.refresh)
    safeTokens.refresh = { ...safeTokens.refresh, token: undefined };
  const responseUser = payload?.user;
  const existingUser = existingUserData?.user || existingUserData;
  const user = responseUser || existingUser || {};
  const safeUser = { ...user };
  delete safeUser.password;
  const normalizedRole = String(safeUser.role || "")
    .trim()
    .replace(/[\s_-]+/g, "")
    .toLowerCase();
  const permissions = (safeUser.permissions || [])
    .filter(
      (permission) =>
        typeof permission === "string" || permission?.enabled === true,
    )
    .map((permission) =>
      typeof permission === "string"
        ? permission
        : permission?.value || permission?.name,
    )
    .filter(Boolean);
  const sessionUser = {
    ...safeUser,
    id: safeUser._id || safeUser.id,
    accessRole: normalizedRole,
    permissions,
  };
  const updatedUserData = { user: safeUser, tokens: safeTokens };

  localStorage.setItem("acesstoken", accessToken);
  localStorage.setItem("userData", JSON.stringify(updatedUserData));
  localStorage.setItem("adminUser", JSON.stringify(sessionUser));
  setRefreshToken(
    tokens?.refresh?.token || tokens?.refreshToken || payload?.refreshToken,
  );
  return accessToken;
};

export const storeFirebaseSession = (idToken, user, refreshToken) => {
  if (!idToken || !user) return null;
  const normalizedRole = String(user.role || "").replace(/[\\s_-]+/g, "").toLowerCase();
  const sessionUser = { ...user, id: user._id || user.id, accessRole: normalizedRole };
  localStorage.setItem("acesstoken", idToken);
  localStorage.setItem("adminUser", JSON.stringify(sessionUser));
  localStorage.setItem("firebaseRefreshToken", refreshToken || "");
  return idToken;
};

export const refreshAuthSession = async () => {
  const refreshToken = localStorage.getItem("firebaseRefreshToken") || getRefreshToken();
  if (!refreshToken) return null;
  const response = await axios.post(`https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(import.meta.env.VITE_FIREBASE_API_KEY)}`, new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken }), { headers: { "Content-Type": "application/x-www-form-urlencoded" } });
  localStorage.setItem("acesstoken", response.data.id_token);
  localStorage.setItem("firebaseRefreshToken", response.data.refresh_token);
  return response.data.id_token;
};
