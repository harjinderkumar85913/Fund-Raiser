import{ useEffect }  from "react"

import { toast } from "react-toastify"
import { Link, useNavigate } from "react-router-dom"




import { useState } from "react"

import Loader from "../../pages/Loader"
import apiServices from "../../../services/apiServices"

export default function AdminManageCompaign() {

 const[compaignData,setCompaignData] = useState([])
  const [loader, setLoader] = useState(false)
  const [display, setDisplay] = useState("block")
  const nav = useNavigate()


  const fetchDrives = () =>{
      setLoader(true)
      setDisplay("none")
      apiServices.getallCompaignData()
        .then((res) =>{
          
         setCompaignData(res.data.data)
         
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

    console.log(compaignData)
useEffect(() =>{
      fetchDrives()
   },[])
    
const updateStatus = (id,status) =>{
let data = {
  _id:id,
  approvalStatus:status
}
setLoader(true)
setDisplay("none")
apiServices.updateApproveCampaignStatus(data)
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
      
     
     {loader ? <Loader /> : null}
      <div className="container mt-4 mb-3" style={{display:display}}>
        

        <h2 className="mb-4 text-center fw-bold text-primary">Manage Compaign</h2>

        <div className="mb-4 text-center">
   

  </div>
        <div className="table-responsive">
          <table className="table table-hover table-bordered text-center align-middle shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>Sr. No</th>
                <th>Title</th>
                <th >Organiser Info</th>
                 <th>Goal Amount</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Category Name</th>
                <th>Image</th>
                <th>Description</th>
                <th>Status</th>
                <th>Approval Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {compaignData?.map((el, index) => (
                <>
                <tr >
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{el.title}</td>
                   <td  className="text-secondary"> <li><i class="bi bi-envelope text-info"></i> {el.addedById?.email}</li>
                   <li><i class="bi bi-eye text-info"></i> {el.addedById?.name}</li>
                   </td>
                   <td className="text-secondary">{el.goalAmount}</td> 
                   <td className="text-secondary">{el.startDate}</td>
                    <td className="text-secondary">{el.endDate}</td>
                     <td className="text-secondary">{el.categoryId?.categoryName}</td>
                    <td className="text-muted"><img src={el.image} style={{height:"100px",width:"150px"}} /></td>
                  <td className="text-secondary">{el.description}</td>
                 <td>
                
                  {
                   el.status
                  }
                 </td>
                 <td>
                
                  {
                   el.approvalStatus
                  }
                 </td>
                  <td >

                   
                     
                <div className="d-flex">
                    {
                    el.approvalStatus == "Pending"?(
                      <>
                      <i class="bi bi-check-square text-success fs-4 fw-4 btn"  onClick={() =>updateStatus(el._id,"Accepted")}></i>
                   <i class="bi bi-x-circle text-danger fs-4 fw-4 btn"  onClick={() =>updateStatus(el._id,"Rejected")}></i>
                      </>
                    ):el.status == "Inactive" ?(
                      <>
                     
                      </>
                    ):el.status == "Rejected" ?(
                      <>
                     
                      </>
                    ):el.status == "Rejected" ?(
                      <>
                     
                      </>
                    ):null
                  }
                </div>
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
