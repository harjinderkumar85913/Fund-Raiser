import{ useEffect }  from "react"

import { toast } from "react-toastify"
import { Link, useNavigate } from "react-router-dom"


import Loader from "../../pages/Loader"
import apiServices from "../../../services/apiServices"
import { useState } from "react"

export default function ManageCompaign() {

 const[compaignData,setCompaignData] = useState([])
  const [loader, setLoader] = useState(false)
  const [display, setDisplay] = useState("block")
  const nav = useNavigate()


  const fetchDrives = () =>{
    setLoader(true)
    setDisplay("none")
    let data = {
      addedById:sessionStorage.getItem("organizerId")
    }
    apiServices.getallCompaignData(data)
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
apiServices.updateCompaigStatus(data)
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
              <h1 className="text-white">Manage Compaign</h1>
            </div>
          </div>
        </div>
      </section>
     {loader ? <Loader /> : null}
      <div className="container mt-4 mb-3" style={{display:display}}>
        

        <h2 className="mb-4 text-center fw-bold text-primary">Manage Compaign</h2>

        <div className="mb-4 text-center">
   

  </div>
        <div className="table-responsive">
          <table className="table table-hover table-bordered text-center align-middle shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Title</th>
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
                  <td>

                 
                 <div className="d-flex">
                     {el.approvelStatus == "Pending"?(
                      <>
                      <Link to={"/organizer/updateCompaign/"+el._id}><i class="bi bi-pencil-square fs-4 fw-4 text-info btn"></i></Link>
                      </>
                    ):null}
                     
                  {
                    el.status == "Pending"?(
                      <>
                     <i class="bi bi-x-circle text-danger fs-4 fw-4 btn"  onClick={() =>updateStatus(el._id,"Inactive")}></i>
                      <i class="bi bi-check-square text-success fs-4 fw-4 btn"  onClick={() =>updateStatus(el._id,"Active")}></i>
                      </>
                    ):el.status == "Inactive" ?(
                      <>
                      <i class="bi bi-check-square text-success fs-4 fw-4 btn"  onClick={() =>updateStatus(el._id,"Active")}></i>
                      </>
                    ):el.status == "Active" ?(
                      <>
                      <i class="bi bi-check-square text-success fs-4 fw-4 btn"  onClick={() =>updateStatus(el._id,"Inactive")}></i>
                      </>
                    ):null}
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
