
import { useEffect, useState } from "react";
import Modal from "react-modal"
import { Link } from "react-router-dom";
import apiServices from "../../../services/apiServices";
import Switch from "react-switch";
import { toast } from "react-toastify";
import Loader from "../../pages/Loader";
export default function ManageCategory() {
    const[categoryData,setCategoryData] = useState([])
     const [display, setDisplay] = useState("block");
        const [loader, setLoader] = useState(false);
    
     const fetchCategory = () => {
            setLoader(true);
            setDisplay("none");
    
           apiServices.getallCategory()
                .then((res) => {
                   setCategoryData(res.data.data);
                })
                .catch((err) => {
                    console.error("Failed to fetch organizers:", err);
                })
                .finally(() => {
                    setTimeout(() => {
                        setLoader(false);
                        setDisplay("block");
                    }, 500); 
                });
        };
    
        useEffect(() => {
            fetchCategory();
        }, []);

    const deleteCategory = (id,status) =>{
        let data = {
            _id:id,
            status:status
        }
        console.log(data)
            apiServices.updateCategoryStatus(data)
            .then((res) =>{
                toast.success(res.data.message)
                console.log(res.data.error)
                fetchCategory()
            })
            .catch((err) =>{
                console.log(err)
            })
    }
  
    return (
     <>
     {loader?<Loader />:null}
      <div className="container mt-4" style={{display:display}}>
        <div className="row">
            <div className="col-2 offset-10">
                <Link to={"/admin/addcategory"}><i class="bi bi-plus-circle-dotted fs-5" style={{color:"#17A589"}}></i> Add</Link>
                
            </div>
        </div>

        <h2 className="mb-4 text-center fw-bold text-primary">Manage Category</h2>

        <div className="mb-4 text-center">
   

  </div>
        <div className="table-responsive">
          <table className="table table-hover table-bordered text-center align-middle shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Category Name</th>
                <th>Image</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categoryData?.map((el, index) => (
                <>
                <tr >
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{el.categoryName}</td>
                  <td className="text-muted"><img src={el.image} style={{height:"100px",width:"150px"}} /></td>
                   
                  <td className="text-secondary">{el.description}</td>
                 <td>
                 
                  {
                   el.status
                  }
                 </td>
                  <td>

                    <Link to={"/admin/updateCategory/"+el._id}><i class="bi bi-pencil-square fs-4 fw-4 text-info btn"></i></Link>
                     
                  {
                    el.status == "Active"?(
                      <>
                     <i class="bi bi-x-circle text-danger fs-4 fw-4 btn"  onClick={() =>deleteCategory(el._id,"Inactive")}></i>
                      </>
                    ):<>
                    <i class="bi bi-check-square text-success fs-4 fw-4 btn"  onClick={() =>deleteCategory(el._id,"Active")}></i>
                    </>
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
  