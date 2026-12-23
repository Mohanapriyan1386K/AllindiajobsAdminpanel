import { useEffect, useState } from "react";
import { Alert, Box, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import ReusableInput from "../../Component/ReusableInput";
import CustomDropdown from "../../Component/CustomDropdown";
import CustomToggleSwitch from "../../Component/CustomToggleSwitch";
import CloudinaryImageUpload from "../../Component/CloudinaryImageUpload";
import { closeModal } from "../../Redux/Reducers/modalSlice";
import { createAdminRecord, listAdminRecords, updateAdminRecord } from "../../Api/adminApi";

const blank = { name: "", slug: "", logoUrl: "", shortDescription: "", industryId: "", websiteUrl: "", careerPageUrl: "", country: "India", locations: [], sourceUrl: "", verificationStatus: "unverified", lastVerifiedAt: "", isFeatured: false };
export default function CompanyForm({ company, onSaved }) {
  const dispatch = useDispatch(); const [values, setValues] = useState(company ? { ...blank, ...Object.fromEntries(Object.keys(blank).map((key) => [key, company[key]])), industryId: company.industryId?._id || company.industryId || "", locations: company.locations || [], lastVerifiedAt: company.lastVerifiedAt ? String(company.lastVerifiedAt).slice(0, 10) : "" } : blank);
  const [industries, setIndustries] = useState([]); const [saving, setSaving] = useState(false); const [error, setError] = useState("");
  useEffect(() => { listAdminRecords("/admin/categories", { type: "industry", status: "active" }).then((r) => setIndustries(r.rows)).catch((e) => setError(e.response?.data?.message || "Could not load industries.")); }, []);
  const set = (key, value) => setValues((current) => ({ ...current, [key]: value }));
  const submit = async (event) => { event.preventDefault(); setSaving(true); setError(""); const locations = Array.isArray(values.locations) ? values.locations.join("\n") : values.locations; const payload = { ...values, locations: String(locations || "").split(/\r?\n/).map((x) => x.trim()).filter(Boolean), lastVerifiedAt: values.lastVerifiedAt || null }; try { if (company?._id) await updateAdminRecord("/admin/companies", company._id, payload); else await createAdminRecord("/admin/companies", payload); onSaved?.(); dispatch(closeModal()); } catch (e) { setError(e.response?.data?.message || "Could not save company."); } finally { setSaving(false); } };
  return <Box component="form" onSubmit={submit} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2, py: 1 }}>
    {error && <Alert severity="error" sx={{ gridColumn: "1 / -1" }}>{error}</Alert>}
    <ReusableInput label="Company name" value={values.name} required onChange={(e) => set("name", e.target.value)} />
    <ReusableInput label="URL slug" value={values.slug} onChange={(e) => set("slug", e.target.value)} />
    <CloudinaryImageUpload label="Company logo" resourceType="company-logo" value={values.logoUrl} onChange={(value) => set("logoUrl", value)} />
    <ReusableInput label="Logo URL (optional manual entry)" type="url" value={values.logoUrl} onChange={(e) => set("logoUrl", e.target.value)} />
    <CustomDropdown label="Industry" value={values.industryId} options={industries} onChange={(value) => set("industryId", value)} placeholder="Choose an industry" helperText={industries.length ? "" : "No industries found. Add one from the Industries page."} />
    <ReusableInput label="Website URL" type="url" value={values.websiteUrl} onChange={(e) => set("websiteUrl", e.target.value)} />
    <ReusableInput label="Official career page URL" type="url" required value={values.careerPageUrl} onChange={(e) => set("careerPageUrl", e.target.value)} />
    <ReusableInput label="Country" value={values.country} onChange={(e) => set("country", e.target.value)} />
    <ReusableInput label="Source URL" type="url" required value={values.sourceUrl} onChange={(e) => set("sourceUrl", e.target.value)} />
    <ReusableInput label="Short description" multiline minRows={3} value={values.shortDescription} onChange={(e) => set("shortDescription", e.target.value)} />
    <ReusableInput label="Locations (one per line)" multiline minRows={3} value={Array.isArray(values.locations) ? values.locations.join("\n") : values.locations} onChange={(e) => set("locations", e.target.value)} />
    <CustomDropdown label="Career page verification" value={values.verificationStatus} options={["unverified", "verified", "needs_review"].map((value) => ({ value, label: value }))} onChange={(value) => set("verificationStatus", value)} />
    <ReusableInput label="Last verified date" type="date" value={values.lastVerifiedAt} onChange={(e) => set("lastVerifiedAt", e.target.value)} slotProps={{ inputLabel: { shrink: true } }} />
    <CustomToggleSwitch checked={values.isFeatured} label="Featured company" onChange={(checked) => set("isFeatured", checked)} />
    <Box sx={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end", gap: 1 }}><Button onClick={() => dispatch(closeModal())}>Cancel</Button><Button type="submit" variant="contained" disabled={saving}>{saving ? "Saving…" : company?._id ? "Save company" : "Create company"}</Button></Box>
  </Box>;
}
