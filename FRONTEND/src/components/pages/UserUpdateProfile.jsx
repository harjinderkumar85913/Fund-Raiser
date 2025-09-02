import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import Loader from "../pages/Loader"
import apiServices from "../../services/apiServices"

export default function UserUpdateProfile() {

 const[name,setName] = useState("")
  const[phone,setPhone] = useState("")
  const[address,setAddress] = useState("")
  const[loader,setLoader] = useState(false)
  const[display,setDisplay] = useState("block")
  const nav = useNavigate()

useEffect(() =>{
  let data = {
      _id:sessionStorage.getItem("userId")
    }
    apiServices.getsingleUsers(data)
    .then((res) =>{
      setName(res.data.data.name)
     
    })
  let data1 = {
    userId:sessionStorage.getItem("userId")
  }
  apiServices.getsingleCustomer(data1)
  .then((res) =>{
    setPhone(res.data.data.phone)
    setAddress(res.data.data.address)
  })
},[])
  
  const updateData = (e) =>{
    e.preventDefault()
let data1 = {
    name:name,
    _id:sessionStorage.getItem("customerId")
}
   
apiServices.updateUserData(data1)

    .then((res) =>{
      if(res.data.success == true){
       console.log(res.data.message)
       
       
      }
      else{
        toast.error(res.data.message)
        
      }
    })
   let data = {
    name:name,
    phone:phone,
    address:address,
    userId:sessionStorage.getItem("customerId")
   }
    setLoader(true)
    setDisplay("none")
    apiServices.updateCustomerData(data)
    .then((res) =>{
      if(res.data.success == true){
        toast.success(res.data.message)
        setDisplay("block")
        setLoader(false)
        nav("/profile")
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
      {loader?<Loader />:null}
       <div style={{display:display}}>
         <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
          <div className="form-container p-4 rounded shadow bg-white" style={{ width: "600px" }}>
            <h2 className="text-center mb-4">Update Profile</h2>
  
            <form onSubmit={updateData}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Name" className="form-control" />
              </div>
  <div className="mb-3">
                <label className="form-label">Phone</label>
                <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="Name" className="form-control" />
              </div>
  
             

              
              
  
             
               <div className="mb-3">
                <label className="form-label">Address</label>
                <textarea type="text" value={address} onChange={(e) => setAddress(e.target.value)} required className="form-control" />
              </div>
              <button type="submit" className="btn btn-primary w-100">Save</button>
            </form>
          </div>
        </div>
       </div>
      </>
    );
  }
  