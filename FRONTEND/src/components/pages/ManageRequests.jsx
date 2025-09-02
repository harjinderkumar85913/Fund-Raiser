import { use, useEffect } from "react"

import { toast } from "react-toastify"
import { Link, useNavigate, useParams } from "react-router-dom"



import { useState } from "react"
import apiServices from "../../services/apiServices"
import Loader from "./Loader"


export default function ManageRequests() {


  const [requestData, setRequestData] = useState([])
  const [loader, setLoader] = useState(false)
  const [display, setDisplay] = useState("block")
  const nav = useNavigate()
    
  useEffect(() => {
    setDisplay("none")
    setLoader(true)
    let data = {
        volunteerId:sessionStorage.getItem("customerId")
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
  }, [])



  return (
    <>

      <section className="news-detail-header-section text-center">
        <div className="section-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-12">
              <h1 className="text-white">View Requests</h1>
            </div>
          </div>
        </div>
      </section>
      {loader ? <Loader /> : null}
     <div className="container mt-4" style={{display:display}}>
        

        <h2 className="mb-4 text-center fw-bold text-primary">View Requests</h2>

        <div className="mb-4 text-center">
   

  </div>
        <div className="table-responsive">
          <table className="table table-hover table-bordered text-center align-middle shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>Sr. No</th>
                 <th>Organizer Name</th>
                <th>Organizer Email</th>
                 <th>Drive Title</th>
                 <th>Drive Location</th>
                  <th>Drive Start Date</th>
                   <th>Drive End Date</th>
                <th>Image</th>
                 <th>Anouncements</th>
                <th>Description</th>
               
                <th>Status</th>
               
                
              </tr>
            </thead>
            <tbody>
              {requestData?.map((el, index) => (
                <>
                <tr >
                  <td>{index + 1}</td>
                   <td className="fw-semibold">{el.organizerId?.name}</td>
                    <td className="fw-semibold">{el.organizerId?.email}</td>
                  <td className="fw-semibold">{el.driveId?.title}</td>
                   <td className="text-secondary">{el.driveId?.location}</td>
                    <td className="text-secondary">{el.driveId?.startDate}</td>
                     <td className="text-secondary">{el.driveId?.endDate}</td>
                  <td className="text-muted"><img src={el.driveId?.image} style={{height:"100px",width:"150px"}} /></td>
                    <td className="text-secondary">{
                        el.status == "Accepted"?(
                            <>
                            <Link to={"/viewanouncements/"+el?.organizerId?._id}><i class="bi bi-megaphone fs-2 text-info"></i></Link>
                            </>
                        ):<>
                        No Anouncement
                        </>
}</td>
                  <td className="text-secondary">{el.driveId?.description}</td>
                 <td>
                 
                  {
                   el.status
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
