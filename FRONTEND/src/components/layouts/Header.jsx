import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useLocation } from "react-router-dom";



export default function Header(){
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
        src= "/assets/images/logo.png"
        className="logo img-fluid"
        alt="Kind Heart Charit"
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
          <Link to={"/"} className="nav-link click-scroll">Home</Link>
          
            
          
        </li>
        <li className="nav-item">
        <Link to={"about"} className="nav-link click-scroll">About</Link>
        </li>
        <li className="nav-item">
        <Link to={"/viewCategories"} className="nav-link click-scroll">Categories</Link>
        </li>
        
       

        
        {token? (
          
          <>
           <li className="nav-item">
        <Link to={"/viewDonations"} className="nav-link click-scroll">Donations</Link>
        </li>
        <li className="nav-item">
        <Link to={"/manageRequests"} className="nav-link click-scroll">Requests</Link>
        </li>
         <li className="nav-item">
        <Link to={"/profile"} className="nav-link click-scroll">Profile</Link>
        </li>
         <li className="nav-item">
        <Link
          onClick={logout}
          className="nav-link click-scroll"
          style={{ cursor: "pointer" }}
        >
          Logout
        </Link>
      </li>
          </>
       
      
        ) : (
          <>
          <li className="nav-item">
      <Link to="/login" className="nav-link click-scroll">Login/SignUp</Link>
    </li>    
  
  </>
          
        )}
        
       
      </ul>
    </div>
  </div>
</nav>

        </>
    )
}