import { useState } from "react"
import apiServices from "../../services/apiServices"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import Loader from "../pages/Loader"

export default function OrganizerRegister() {

  const[name,setName] = useState("")
  const[email,setEmail] = useState("")
  const[password,setPassword] = useState("")
  const[image,setImage] = useState("")
  const[adhaarFrontImage,setAdhaarFrontImage] = useState("")
  const[adhaarBackImage,setAdhaarBackImage] = useState("")
  const[phone,setPhone] = useState("")
  const[address,setAddress] = useState("")
  const[loader,setLoader] = useState(false)
  const[display,setDisplay] = useState("block")
  const nav = useNavigate()
  const registerData = (e) =>{
    e.preventDefault()

    let data = new FormData()
    data.append("name",name)
    data.append("email",email)
    data.append("password",password)
    data.append("image",image)
    data.append("aadhaarFrontImage",adhaarFrontImage)
    data.append("aadhaarBackImage",adhaarBackImage)
    data.append("phone",phone)
    data.append("address",address)
    setLoader(true)
    setDisplay("none")
    apiServices.organizerRegister(data)
    .then((res) =>{
      if(res.data.success == true){
        toast.success(res.data.message)
        setDisplay("block")
        setLoader(false)
        nav("/login")
      }
      else{
        toast.error(res.data.message)
         setDisplay("block")
        setLoader(false)
      }
    })
    .catch((err) =>{
      console.log(err)
       setDisplay("block")
        setLoader(false)
    })
    
  }
    return (
      <>
      <section className="news-detail-header-section text-center">
        <div className="section-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-12">
              <h1 className="text-white">Organizer Register</h1>

            </div>
          </div>
        </div>
      </section>
      {loader?<Loader />:null}
       <div style={{display:display}}>
         <div className="container d-flex justify-content-center align-items-center mt-5 mb-5" style={{ minHeight: "100vh" }}>
          <div className="form-container p-4 rounded shadow bg-white" style={{ width: "600px" }}>
            <h2 className="text-center mb-4">Be an Organizer</h2>
  
            <form onSubmit={registerData}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Name" className="form-control" />
              </div>
  
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required className="form-control" />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="Password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required className="form-control" />
              </div>

                <div className="mb-3">
                <label className="form-label">Mobile No</label>
                <input type="text" value={phone} maxLength={10} minLength={10} onChange={(e) => setPhone(e.target.value)} required className="form-control" />
              </div>
              <div className="mb-3">
                <label className="form-label">Uplaod Your Image</label>
                <input type="file"  onChange={(e) => setImage(e.target.files[0])} required className="form-control" />
              </div>
              <div className="mb-3">
                <label className="form-label">Your Adhar Card Front Image</label>
                <input type="file"  onChange={(e) => setAdhaarFrontImage(e.target.files[0])} required className="form-control" />
              </div>
  
             <div className="mb-3">
                <label className="form-label">Your Adhar Card Back Image</label>
                <input type="file"  onChange={(e) => setAdhaarBackImage(e.target.files[0])} required className="form-control" />
              </div>
               <div className="mb-3">
                <label className="form-label">Address</label>
                <textarea type="text" value={address} onChange={(e) => setAddress(e.target.value)} required className="form-control" />
              </div>
              <button type="submit" className="btn btn-primary w-100">Register as Organizer</button>
            </form>
          </div>
        </div>
       </div>
      </>
    );
  }
  