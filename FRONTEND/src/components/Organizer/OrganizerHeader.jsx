import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useLocation } from "react-router-dom";



export default function OrganizerHeader(){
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
    return(
        <>
        <header className="site-header">
  <div className="container">
    <div className="row">
      <div className="col-lg-8 col-12 d-flex flex-wrap">
        <p className="d-flex me-4 mb-0">
          <i className="bi-geo-alt me-2" />
          Akershusstranda 20, 0150 Oslo, Norway
        </p>
        <p className="d-flex mb-0">
          <i className="bi-envelope me-2" />
          <a href="mailto:info@company.com">info@company.com</a>
        </p>
      </div>
      <div className="col-lg-3 col-12 ms-auto d-lg-block d-none">
        <ul className="social-icon">
          <li className="social-icon-item">
            <a href="#" className="social-icon-link bi-twitter" />
          </li>
          <li className="social-icon-item">
            <a href="#" className="social-icon-link bi-facebook" />
          </li>
          <li className="social-icon-item">
            <a href="#" className="social-icon-link bi-instagram" />
          </li>
          <li className="social-icon-item">
            <a href="#" className="social-icon-link bi-youtube" />
          </li>
          <li className="social-icon-item">
            <a href="#" className="social-icon-link bi-whatsapp" />
          </li>
        </ul>
      </div>
    </div>
  </div>
</header>
<nav className="navbar navbar-expand-lg bg-light shadow-lg">
  <div className="container">
    <a className="navbar-brand" href="index.html">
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
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
      aria-controls="navbarNav"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <Link className="nav-link click-scroll" to={"/organizer"} >
            Dashboard
          </Link>
        </li>
       
        <li className="nav-item">
          <div class="dropdown">
  <Link class="nav-link click-scroll dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
    Drives
  </Link>
  <ul class="dropdown-menu">
    <li><Link class="dropdown-item" to={"/organizer/addDrives"}>Add Drives</Link></li>
    <li><Link class="dropdown-item" to={"/organizer/manageDrives"}>Manage Drives</Link></li>
    
  </ul>
</div>
        </li>
          <li className="nav-item">
          <div class="dropdown">
  <Link class="nav-link click-scroll dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
   Compaign
  </Link>
  <ul class="dropdown-menu">
    <li><Link class="dropdown-item" to={"/organizer/addCompaign"}>Add Compaign</Link></li>
    <li><Link class="dropdown-item" to={"/organizer/managecampaigns"}>ManageCompaign</Link></li>
    
  </ul>
</div>
        </li>
       
       
          <li className="nav-item">
          <div class="dropdown">
  <Link class="nav-link click-scroll dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
  Anouncements
  </Link>
  <ul class="dropdown-menu">
    <li><Link class="dropdown-item" to={"/organizer/addanouncements"}>Add </Link></li>
    <li><Link class="dropdown-item" to={"/organizer/manageanouncements"}>Manage </Link></li>
    
  </ul>
</div>
        </li>
        
        
          <li className="nav-item">
          <div class="dropdown">
  <Link class="nav-link click-scroll dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
  View
  </Link>
  <ul class="dropdown-menu">
    <li><Link class="dropdown-item" to={"/organizer/manageRequests"}>Requests</Link></li>
    <li><Link class="dropdown-item" to={"/organizer/viewDonation"}>Donations</Link></li>
    
  </ul>
</div>
        </li>
       
 <li className="nav-item">
          <Link className="nav-link click-scroll" to={"/organizer/profile"}>
          Profile
          </Link>
        </li>
          <li className="nav-item">
          <Link className="nav-link click-scroll" onClick={logout}>
           Logout
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
        
        
        

        </>
    )
}