import { Dashboard, Work, Business, Category, People, History, Payments, WorkspacePremium, ViewCarousel } from "@mui/icons-material";

export const MenuItem = [
  { title: "Overview", path: "/admin/dashboard", icon: <Dashboard />, end: true },
  { title: "Jobs", path: "/admin/jobs", icon: <Work /> },
  { title: "Companies", path: "/admin/companies", icon: <Business /> },
  { title: "Banners", path: "/admin/banners", icon: <ViewCarousel /> },
  { title: "Categories", path: "/admin/categories", icon: <Category /> },
  { title: "Industries", path: "/admin/industries", icon: <Business /> },
  { title: "Users", path: "/admin/users", icon: <People /> },
  { title: "Payments", path: "/admin/payments", icon: <Payments /> },
  { title: "Premium offer", path: "/admin/premium", icon: <WorkspacePremium />, superAdmin: true },
  { title: "Audit log", path: "/admin/audit-logs", icon: <History />, superAdmin: true },
  { title: "Admin accounts", path: "/admin/admins", icon: <People />, superAdmin: true },
];
