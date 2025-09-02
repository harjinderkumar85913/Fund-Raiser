import{ useEffect }  from "react"

import { toast } from "react-toastify"
import { Link, useNavigate } from "react-router-dom"


import Loader from "../../pages/Loader"
import apiServices from "../../../services/apiServices"
import { useState } from "react"

export default function ManageAnouncements() {

 const[anouncementData,setAnouncementData] = useState([])
  const [loader, setLoader] = useState(false)
  const [display, setDisplay] = useState("block")
  const nav = useNavigate()


  const fetchDrives = () =>{
    setLoader(true)
    setDisplay("none")
    let data = {
        addedById:sessionStorage.getItem("organizerId")
    }
    apiServices.getallAnouncementData(data)
      .then((res) =>{
        
       setAnouncementData(res.data.data)
       
      }
    )
    .catch((err) =>{
       
      console.log(err)
    })
    setTimeout(() => {
      setDisplay("block")
      setLoader(false)
    }, 500);
  }
useEffect(() =>{
      fetchDrives()
   },[])
    
const updateStatus = (id,status) =>{
let data = {
  _id:id,
  status:status
}
setLoader(true)
setDisplay("none")
apiServices.updateAnouncementStatus(data)
.then((res) =>{
  toast.success(res.data.message)
  setLoader(false)
  setDisplay("block")
  fetchDrives()
})
.catch((err) =>{
  console.log(err)
})
}
 
  return (
    <>
      
      <section className="news-detail-header-section text-center">
        <div className="section-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-12">
              <h1 className="text-white">Manage Anouncements</h1>
            </div>
          </div>
        </div>
      </section>
     {loader ? <Loader /> : null}
      <div className="container mt-4 mb-3" style={{display:display}}>
        

        <h2 className="mb-4 text-center fw-bold text-primary">Manage Anouncements</h2>

        <div className="mb-4 text-center">
   

  </div>
        <div className="table-responsive">
          <table className="table table-hover table-bordered text-center align-middle shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>Sr. No</th>
                <th>Title</th>
                <th>Message</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {anouncementData?.map((el, index) => (
                <>
                <tr >
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{el.title}</td>
                   <td className="text-secondary">{el.message}</td>
                   
                
                  <td>

                    <Link to={"/organizer/updateanouncements/"+el._id}><i class="bi bi-pencil-square fs-4 fw-4 text-info btn"></i></Link>
                     
                  {
                    el.status == "Active"?(
                      <>
                     <i class="bi bi-x-circle text-danger fs-4 fw-4 btn"  onClick={() =>updateStatus(el._id,"Inactive")}></i>
                      </>
                    ):el.status == "Inactive" ?(
                      <>
                      <i class="bi bi-check-square text-success fs-4 fw-4 btn"  onClick={() =>updateStatus(el._id,"Active")}></i>
                      </>
                    ):null
                  }
                  </td>
                </tr>
                </>
              ))}
            </tbody>
          </table>
        </div>

        
      </div>
    </>
  );
}
