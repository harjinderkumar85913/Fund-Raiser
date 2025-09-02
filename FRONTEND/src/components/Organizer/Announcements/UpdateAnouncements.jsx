import{ useEffect }  from "react"

import { toast } from "react-toastify"
import { useNavigate, useParams } from "react-router-dom"


import Loader from "../../pages/Loader"
import apiServices from "../../../services/apiServices"
import { useState } from "react"

export default function UpdateAnouncements() {

  const [title, setTitle] =useState("")
  const [message, setMessage] = useState("")
 
  const [loader, setLoader] = useState(false)
  const [display, setDisplay] = useState("block")
  const nav = useNavigate()
const params = useParams()
const id = params.id
useEffect(() =>{
    setLoader(true)
    setDisplay("none")
    let data = {
        _id:id
    }
    apiServices.getsingleAnouncementData(data)
    .then((res) =>{
        setTitle(res.data.data.title)
        setMessage(res.data.data.message)
    })
    setTimeout(() => {
        setLoader(false)
        setDisplay("block")
    }, 500);
},[])
    

  const addData = (e) => {
    e.preventDefault()

   
    
    
    let data = {
    addedById:sessionStorage.getItem("organizerId"),
    title:title,
    message:message,
    _id:id
    }
    setLoader(true)
    setDisplay("none")
    apiServices.updateAnouncementData(data)
      .then((res) => {
        if (res.data.success == true) {
          toast.success(res.data.message)
        setTimeout(() => {
           nav("/organizer/manageanouncements") 
        }, 500);
       
        }
        else {
          toast.error(res.data.message)
        console.log(res.data.error)        }
      })
      .catch((err) => {
        console.log(err)
       
      })
      setTimeout(() => {
        setDisplay("block")
      setLoader(false)
      }, 500);
  }
  return (
    <>
     
      <section className="news-detail-header-section text-center">
        <div className="section-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-12">
              <h1 className="text-white">Update Anouncements</h1>
            </div>
          </div>
        </div>
      </section>
       {loader ? <Loader /> : null}
      <div className="mt-3 mb-3" style={{ display: display }}>
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
          <div className="form-container p-4 rounded shadow bg-white" style={{ width: "600px" }}>
            <h2 className="text-center mb-4">Update Anouncements</h2>

            <form onSubmit={addData}>
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Title" className="form-control" />
              </div>

             


              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea type="text" value={message} onChange={(e) => setMessage(e.target.value)} required className="form-control" />
              </div>
              <button type="submit" className="btn btn-primary w-100">Save</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
