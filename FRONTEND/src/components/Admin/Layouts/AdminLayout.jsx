import { Outlet } from "react-router-dom";
import AdminHeader from "./AdminHeader";
import AdminSidebar from "../pages/adminSidebar";

export default function AdminLayout() {
  return (
    <div className="container-fluid d-flex flex-column vh-100">
      {/* Header should take only its required height */}
      <AdminHeader />

      {/* Row for Sidebar & Content */}
      <div className="row g-0 flex-grow-1">
        {/* Sidebar */}
        <div className="col-2 bg-dark text-light p-0" style={{ minWidth: "250px" }}>
          <AdminSidebar />
        </div>

        {/* Right Content */}
        <div className="col bg-light p-3" style={{ minHeight: "100vh", overflow: "auto", width:"100%" }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
