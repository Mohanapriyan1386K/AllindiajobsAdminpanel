import api from "./api";

export const syncFirebaseProfile = async (idToken) => {
  const response = await api.post("/auth/sync", {}, {
    headers: { Authorization: `Bearer ${idToken}` },
  });
  return response.data;
};
