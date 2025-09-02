import { use, useEffect } from "react"

import { toast } from "react-toastify"
import { useNavigate, useParams } from "react-router-dom"



import { useState } from "react"
import apiServices from "../../../services/apiServices"
import Loader from "../../pages/Loader"


export default function OrganizerManageRequests() {


  const [requestData, setRequestData] = useState([])
  const [loader, setLoader] = useState(false)
  const [display, setDisplay] = useState("block")
  const nav = useNavigate()
    
const fetchRequestData = () =>{
    setDisplay("none")
    setLoader(true)
    let data = {
        organizerId:sessionStorage.getItem("organizerId")
    }
   apiServices.getallRequestData(data)
      .then((res) => {

       setRequestData(res.data.data)

      }
      )
      .catch((err) => {

        console.log(err)
      })
    setTimeout(() => {
      setLoader(false)
      setDisplay("block")
    }, 500);
}

  useEffect(() => {
    fetchRequestData()
  }, [])

const updateStatus = (id,status) =>{
let data = {
  _id:id,
  status:status
}
setLoader(true)
setDisplay("none")
apiServices.updateRequestStatus(data)
.then((res) =>{
  toast.success(res.data.message)
  setLoader(false)
  setDisplay("block")
 fetchRequestData()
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
              <h1 className="text-white">Manage Requests</h1>
            </div>
          </div>
        </div>
      </section>
      {loader ? <Loader /> : null}
     <div className="container mt-4" style={{display:display}}>
        

        <h2 className="mb-4 text-center fw-bold text-primary">Manage Requests</h2>

        <div className="mb-4 text-center">
   

  </div>
        <div className="table-responsive">
          <table className="table table-hover table-bordered text-center align-middle shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>Sr. No</th>
                <th>Volunteer Name</th>
                 <th>Volunteer Email</th>
                <th>Drive Title</th>
                 <th>Drive Location</th>
                  <th>Drive Start Date</th>
                   <th>Drive End Date</th>
                <th>Image</th>
                <th>Description</th>
                <th>Status</th>
                <th style={{width:"10%"}}>Action</th>
              </tr>
            </thead>
            <tbody>
              {requestData?.map((el, index) => (
                <>
                <tr >
                  <td>{index + 1}</td>
                   <td className="fw-semibold">{el.volunteerId?.name}</td>
                   <td className="fw-semibold">{el.volunteerId?.email}</td>
                  <td className="fw-semibold">{el.driveId?.title}</td>
                   <td className="text-secondary">{el.driveId?.location}</td>
                    <td className="text-secondary">{el.driveId?.startDate}</td>
                     <td className="text-secondary">{el.driveId?.endDate}</td>
                  <td className="text-muted"><img src={el.driveId?.image} style={{height:"100px",width:"150px"}} /></td>
                   
                  <td className="text-secondary">{el.driveId?.description}</td>
                 <td>
                 
                  {
                   el.status
                  }
                 </td>
                  {
                    el.status == "Pending"?(
                      <>
                       <i class="bi bi-check-square text-success mt-4 fs-4 fw-4 btn"  onClick={() =>updateStatus(el._id,"Accepted")}></i>
                     <i class="bi bi-x-circle text-danger mt-4 fs-4 fw-4 btn"  onClick={() =>updateStatus(el._id,"Rejected")}></i>
                      </>
                    ):null
                  }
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
