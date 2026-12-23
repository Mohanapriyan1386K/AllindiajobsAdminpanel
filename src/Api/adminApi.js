import api from "./api";

export async function listAdminRecords(path, params) {
  const response = await api.get(path, { params });
  const data = response.data?.data;
  return {
    rows: Array.isArray(data) ? data : data?.results || [],
    total: response.data?.pagination?.total || (Array.isArray(data) ? data.length : 0),
  };
}

export const createAdminRecord = (path, payload) => api.post(path, payload);
export const updateAdminRecord = (path, id, payload) => api.patch(`${path}/${id}`, payload);

export async function changeAdminRecord(path, id, action, kind, resource) {
  if (kind === "delete") return api.delete(`${path}/${id}`);
  if (["admins", "categories"].includes(resource)) return api.patch(`${path}/${id}`, { [kind]: action });
  return api.patch(`${path}/${id}/${kind}`, { [kind]: action });
}
