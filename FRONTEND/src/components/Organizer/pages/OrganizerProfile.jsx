import { useEffect } from "react";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import apiServices from "../../../services/apiServices";
import Loader from "../../pages/Loader";


export default function OrganizerProfile() {
  
   const[email,setEmail] = useState("")
 const[loader,setLoader] = useState(false)
  const[display,setDisplay] = useState("block")
  const [confirm, setConfirm] = useState("");



  // New signup fields:
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const[image,setImage] = useState([])
 
useEffect(() =>{
  let data = {
    _id:sessionStorage.getItem("organizerId")
  }
  apiServices.getsingleUsers(data)
  .then((res) =>{
    setName(res.data.data.name)
    setEmail(res.data.data.email)
  })
  let data1 = {
    userId:sessionStorage.getItem("organizerId")
  }
  apiServices.getsingleOrganizer(data1)
  .then((res) =>{
    setPhone(res.data.data.phone)
    setAddress(res.data.data.address)
    setImage(res.data.data.image)
  })
},[])
  return (
    <>
      <section className="news-detail-header-section text-center">
        <div className="section-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-12">
              <h1 className="text-white">Profile</h1>
            </div>
          </div>
        </div>
      </section>
      {loader ? <Loader /> : null}
      <div className="mt-3 mb-3 container-fluid" style={{ display: display }}>
        <div className="row">
         <div className="col-lg-4 mx-auto col-md-6 col-12 mb-4 mb-lg-0">
                  
                      <div
                        className=" mx-auto"
                        style={{
                          backgroundColor: "#fff",
                          borderRadius: "10px",
                          overflow: "hidden",
                          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.7)", // Inline box shadow
                          padding: "20px",
                         
                        }}
                      >
                          <div className="mb-3" style={{display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <img src={image} className="rounded-circle" style={{height:"150px",width:"150px",border: "2px solid #17A589" }} alt="" />
                    </div>
                       <div><h5>👤 {name}</h5></div>
                        <div><h6 className="text-dark">📧 {email}</h6></div>
                        <div><h6 className="text-dark">📱 {phone}</h6></div>
                         <div><h6 className="text-dark">🏠 {address}</h6></div>

                         <div className="mt-3">
                          <Link to={"/organizer/profileUpdate"}>
                            <button className="btn btn-outline-primary ms-2">Update Profile</button>
                          </Link>
                        
                        <Link to={"/organizer/changePassword"}>
                        <button className="btn btn-outline-success ms-5">Change Password</button>
                        </Link>
                          
                         </div>
                      </div>
                    </div>
        </div>
      </div>
    </>
  );
}
