import React from "react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function AdminHeader() {
   const nav=useNavigate();
  
      const [token, setToken] = useState(sessionStorage.getItem("token"));
       useEffect(() => {
         const interval = setInterval(() => {
           setToken(sessionStorage.getItem("token")); // Update token whenever it changes
         }, 1000); 
     
         return () => clearInterval(interval); 
       }, []);
     
       console.log("Token in Header:", token);
      const logout=()=>{
         sessionStorage.removeItem("token");
         sessionStorage.removeItem("name");
         sessionStorage.removeItem("userId");
         toast.success("Logout successfully")
         setTimeout(() => {
           nav('/');
         }, 1000);
       }
  return (
    <nav className="navbar bg-light d-flex justify-content-between px-4 navbar-expand-lg shadow-lg" style={{ width: "100vw" }}>
      {/* Logo Section */}
      <a className="navbar-brand" href="/">
        <img
          src="/assets/images/logo.png"
          className="logo img-fluid"
          alt="Kind Heart Charity"
        />
        <span>
          Kind Heart Charity
          <small>Non-profit Organization</small>
        </span>
      </a>

      {/* Admin Dropdown Section */}
      <div className="btn-group">
        <button
          type="button"
          className="btn btn-light dropdown-toggle"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <i className="bi bi-person-circle"></i> Admin
        </button>
        <ul className="dropdown-menu dropdown-menu-end">
          
          <li>
            <button className="dropdown-item text-danger" onClick={logout}>
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
