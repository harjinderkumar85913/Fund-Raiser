import { use, useEffect } from "react"

import { toast } from "react-toastify"
import { useNavigate, useParams } from "react-router-dom"



import { useState } from "react"
import apiServices from "../../services/apiServices"
import Loader from "./Loader"

export default function ViewDrives() {


  const [drivesData, setDrivesData] = useState([])
  const [loader, setLoader] = useState(false)
  const [display, setDisplay] = useState("block")
  const nav = useNavigate()
   const customerId = sessionStorage.getItem("customerId");
    const params = useParams()
    const id = params.id
  useEffect(() => {
    setDisplay("none")
    setLoader(true)
    let data = {
        categoryId:id
    }
    apiServices.getallDerives(data)
      .then((res) => {

       setDrivesData(res.data.data)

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

const addRequest =(driveId,organizerId) =>{

   if (!customerId || customerId.trim() === "") {
      toast.error("Please log in to make a add request");
      return; // Stop further execution if the user is not logged in
    }

    let data ={
        volunteerId:sessionStorage.getItem("customerId"),
        driveId:driveId,
        organizerId:organizerId
    }
    setLoader(true)
    setDisplay("none")
    apiServices.addRequestData(data)
    .then((res) =>{
       if(res.data.success){
         toast.success(res.data.message)
        console.log(res.data.error)
        setTimeout(() => {
          nav("/manageRequests")
        }, 1000);
       }
       else{
         toast.error(res.data.message)
           console.log(res.data.error)
       }
    })
    .catch((err) =>{
        console.log(err)
    })
    setTimeout(() => {
      setLoader(false)
      setDisplay("block")
    }, 1000);
}

  return (
    <>

      <section className="news-detail-header-section text-center">
        <div className="section-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-12">
              <h1 className="text-white">View Drives</h1>
            </div>
          </div>
        </div>
      </section>
      {loader ? <Loader /> : null}
      <div className="mt-3 mb-3 container" style={{ display: display }}>
      <div className="row">
          {
          drivesData?.map((el) => (
            <>
             {
              el.status == "Active" && el.approvalStatus == "Accepted"?(
                <>
                 <div className="col-lg-4 col-md-6 col-12 mb-4 mt-3 mb-lg-0">
                <div className="featured-block " style={{
                          backgroundColor: "#fff",
                          borderRadius: "10px",
                          overflow: "hidden",
                          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.7)", // Inline box shadow
                          padding: "20px",
                          textAlign: "center",
                        }}>
                     <div className="mb-4">
                 <i class="bi bi-calendar-event text-info"></i> {el.startDate}
                <i class="bi bi-hourglass-split text-danger" style={{marginLeft:"20px"}}></i> {el.endDate}

               </div>


                  <img
                    src={el.image}
                    className="featured-block-image img-fluid"
                    alt=""
                  />
                  <h5 className="mt-3">{el.title}</h5>
                  <p className="">
                    {el.description}
                  </p>


               <button className="btn btn-outline-secondary" onClick={() =>addRequest(el._id,el?.addedById._id)}>Request For Join</button>
                </div>
              </div>
                </>
              ):null
             }
            </>
          ))
        }
      </div>
      </div>
    </>
  );
}
