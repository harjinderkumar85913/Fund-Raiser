import { use, useState } from "react"

import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import Loader from "../../pages/Loader"
import apiServices from "../../../services/apiServices"

export default function AddCategory() {

  const[CategoryName,setCategoryName] = useState("")
 
  const[image,setImage] = useState("")
  const[description,setDescription] = useState("")
  const[loader,setLoader] = useState(false)
  const[display,setDisplay] = useState("block")
  const nav = useNavigate()
  const addData = (e) =>{
    e.preventDefault()

    let data = new FormData()
    data.append("categoryName",CategoryName)
  
    data.append("image",image)
   data.append("description",description)
    setLoader(true)
    setDisplay("none")
   
    apiServices.addCategory(data)
    .then((res) =>{
      if(res.data.success == true){
        toast.success(res.data.message)
        setDisplay("block")
        setLoader(false)
        nav("/admin/managecategory")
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
            <h2 className="text-center mb-4">Add Category</h2>
  
            <form onSubmit={addData}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" value={CategoryName} onChange={(e) => setCategoryName(e.target.value)} required placeholder="Name" className="form-control" />
              </div>
  
              
  
             <div className="mb-3">
                <label className="form-label">Upload Image</label>
                <input type="file"  onChange={(e) => setImage(e.target.files[0])} required className="form-control" />
              </div>
               <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea type="text" value={description} onChange={(e) => setDescription(e.target.value)} required className="form-control" />
              </div>
              <button type="submit" className="btn btn-primary w-100">Save</button>
            </form>
          </div>
        </div>
       </div>
      </>
    );
  }
  