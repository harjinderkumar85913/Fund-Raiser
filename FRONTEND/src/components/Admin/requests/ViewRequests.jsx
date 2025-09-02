import { use, useEffect } from "react"

import { toast } from "react-toastify"
import { useNavigate, useParams } from "react-router-dom"



import { useState } from "react"
import apiServices from "../../../services/apiServices"
import Loader from "../../pages/Loader"



export default function ViewRequests() {


  const [requestData, setRequestData] = useState([])
  const [loader, setLoader] = useState(false)
  const [display, setDisplay] = useState("block")
  const nav = useNavigate()
    
  useEffect(() => {
    setDisplay("none")
    setLoader(true)
    
    apiServices.getallRequestData()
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

     
      {loader ? <Loader/> : null}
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
                 <th>Usre Name</th>
                <th>User Email</th>
                 <th>Drive Title</th>
                 <th>Drive Location</th>
                  <th>Drive Start Date</th>
                   <th>Drive End Date</th>
                <th>Image</th>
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
