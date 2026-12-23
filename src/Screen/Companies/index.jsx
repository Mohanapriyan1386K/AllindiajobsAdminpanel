import { useCallback, useEffect, useState } from "react";
import { Alert, Box, IconButton, MenuItem, TextField, Tooltip } from "@mui/material";
import { useDispatch } from "react-redux";
import CustomPageHeader from "../../Component/CustomPageHeader";
import CustomTable from "../../Component/CustomTable";
import StatusChip from "../../Component/StatusChip";
import ReusableActionButtons from "../../Component/ReusableActionButtons";
import {
  createAdminRecord,
  listAdminRecords,
  changeAdminRecord,
} from "../../Api/adminApi";
import { openModal } from "../../Redux/Reducers/modalSlice";

export default function CompaniesPage() {
  const dispatch = useDispatch();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await listAdminRecords("/admin/companies", {
        page,
        limit: 20,
        ...(q && { q }),
        ...(status && { status }),
      });
      setRows(result.rows);
      setTotal(result.total);
    } catch (e) {
      setError(e.response?.data?.message || "Could not load companies.");
    } finally {
      setLoading(false);
    }
  }, [page, q, status]);
  useEffect(() => {
    load();
  }, [load]);
  const edit = (company) =>
    dispatch(
      openModal({
        title: company ? "Edit Company" : "Add Company",
        component: "COMPANY_FORM",
        maxWidth: "md",
        props: { company, onSaved: load },
      }),
    );
  const action = async (company, value, kind = "status") => {
    try {
      await changeAdminRecord(
        "/admin/companies",
        company._id,
        value,
        kind,
        "companies",
      );
      await load();
    } catch (e) {
      setError(e.response?.data?.message || "Company action failed.");
    }
  };
  const previewLogo = (company) => company.logoUrl && dispatch(openModal({ title: company.name || "Company logo", component: "IMAGE_PREVIEW", maxWidth: "md", props: { src: company.logoUrl, alt: `${company.name || "Company"} logo` } }));
  const columns = [
    { field: "name", headerName: "Company" },
    { field: "logoUrl", headerName: "Logo", render: (r) => r.logoUrl ? <Tooltip title="Click to view full logo"><IconButton onClick={() => previewLogo(r)} aria-label={`View ${r.name} logo`} sx={{ p: 0.5 }}><Box component="img" src={r.logoUrl} alt={`${r.name} logo`} sx={{ width: 42, height: 42, objectFit: "contain", borderRadius: 1, border: "1px solid #e2e8f0", bgcolor: "white" }} /></IconButton></Tooltip> : "—" },
    {
      field: "industryId",
      headerName: "Industry",
      render: (r) => r.industryId?.name || "—",
    },
    { field: "country", headerName: "Country" },
    { field: "verificationStatus", headerName: "Career URL" },
    {
      field: "status",
      headerName: "Status",
      render: (r) => <StatusChip value={r.status} />,
    },
    {
      field: "actions",
      headerName: "Actions",
      render: (r) => <ReusableActionButtons showView={false} onEdit={() => edit(r)} onToggle={() => action(r, r.status === "published" ? "archived" : "published")} toggleTitle={r.status === "published" ? "Archive company" : "Publish company"} toggleAction={r.status === "published" ? "archive" : "publish"} onDelete={() => action(r, "delete", "delete")} />,
    },
  ];
  return (
    <Box>
      <CustomPageHeader
        title="Companies"
        subtitle="Manage employer details and official career pages."
        onRefresh={load}
        refreshing={loading}
        buttonText="Add company"
        onButtonClick={() => edit(null)}
        extraAction={
          <>
            <TextField
              size="small"
              label="Search companies"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
            />
            <TextField
              select
              size="small"
              label="Status"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              sx={{ width: 140 }}
            >
              <MenuItem value="">All</MenuItem>
              {["draft", "published", "archived"].map((v) => (
                <MenuItem key={v} value={v}>
                  {v}
                </MenuItem>
              ))}
            </TextField>
          </>
        }
      />
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <CustomTable
        rows={rows}
        columns={columns}
        loading={loading}
        page={page}
        pageSize={20}
        totalRows={total}
        onPageChange={setPage}
        tableMinWidth={1000}
      />
    </Box>
  );
}
