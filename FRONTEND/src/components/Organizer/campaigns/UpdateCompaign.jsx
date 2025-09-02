import{ useEffect }  from "react"

import { toast } from "react-toastify"
import { useNavigate, useParams } from "react-router-dom"


import Loader from "../../pages/Loader"
import apiServices from "../../../services/apiServices"
import { useState } from "react"

export default function UpdateCompaign() {

  const [title, setTitle] =useState("")
  const [description, setDescription] = useState("")
  const [goalAmount, setGoalAmount] = useState("")
  const [image, setImage] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [categoryId, setCategoryId] = useState("")
  const [categoryData, setCategoryData] = useState([])
  const[prevImage,setPrevImage] = useState([])
  const [loader, setLoader] = useState(false)
  const [display, setDisplay] = useState("block")
  const nav = useNavigate()
const params = useParams()
const id = params.id
useEffect(() =>{
      apiServices.getallCategory()
      .then((res) =>{
        
        setCategoryData(res.data.data)
       
      }
    )
    .catch((err) =>{
       
      console.log(err)
    })
   },[])
    useEffect(() =>{
        let data = {
            _id:id
        }
        apiServices.getsingleCompaignData(data)
        .then((res) =>{
            setTitle(res.data.data.title)
    setCategoryId(res.data.data.categoryId)
    setGoalAmount(res.data.data.goalAmount)
    setStartDate(res.data.data.startDate)
    setEndDate(res.data.data.endDate)
    setDescription(res.data.data.description)
    setPrevImage(res.data.data.image)
        })
    },[])

  const addData = (e) => {
    e.preventDefault()

   
    
    let data = new FormData()
    data.append("title", title)
    data.append("description", description)
    data.append("goalAmount", goalAmount)
    data.append("image", image)
    data.append("startDate", startDate)
    data.append("endDate", endDate)
    data.append("categoryId", categoryId)
    data.append("addedById", sessionStorage.getItem("organizerId"))
    data.append("_id", id)
    setLoader(true)
    setDisplay("none")
    apiServices.updateCompaignData(data)
      .then((res) => {
        if (res.data.success == true) {
          toast.success(res.data.message)
          setDisplay("block")
          setLoader(false)
        nav("/organizer/managecampaigns")
        }
        else {
          toast.error(res.data.message)
          setDisplay("block")
          setLoader(false)
        }
      })
      .catch((err) => {
        console.log(err)
        setDisplay("block")
        setLoader(false)
      })

  }
  return (
    <>
     
      <section className="news-detail-header-section text-center">
        <div className="section-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-12">
              <h1 className="text-white">Update Compaign</h1>
            </div>
          </div>
        </div>
      </section>
       {loader ? <Loader /> : null}
      <div className="mt-3 mb-3" style={{ display: display }}>
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
          <div className="form-container p-4 rounded shadow bg-white" style={{ width: "600px" }}>
            <h2 className="text-center mb-4">Update Compaign</h2>

            <form onSubmit={addData}>
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Title" className="form-control" />
              </div>

              <div className="mb-3">
                <label className="form-label">Goal Amount</label>
                <input type="number" value={goalAmount} onChange={(e) => setGoalAmount(e.target.value)} placeholder="Goal Amount" required className="form-control" />
              </div>
                <div className="mb-3">
                
                <img src={prevImage} style={{height:"100px",width:"170px"}} />
              </div>
              <div className="mb-3">
                <label className="form-label">Image</label>
                <input type="file" onChange={(e) => setImage(e.target.files[0])} placeholder="Password"  className="form-control" />
              </div>

              <div className="mb-3">
                <label className="form-label">Start Date</label>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required className="form-control" />
              </div>
              <div className="mb-3">
                <label className="form-label">End Date</label>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required className="form-control" />
              </div>
              <div className="mb-3">
                <label className="form-label">Select Category</label>
                <select name="" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} equired id="" className="form-control">
                  <option>Select Category</option>
                 {
                  categoryData?.map((el) =>(
                    <>
                   {
                    el.status == "Active"?(
                      <>
                       <option value={el._id}>{el.categoryName}</option>
                      </>
                    ):null
                   }
                    </>
                  ))
                 }
                </select>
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
