import { useEffect, useState } from "react";
import apiServices from "../../../services/apiServices";
import Loader from "../../pages/Loader";
import { toast } from "react-toastify";

export default function UserList() {
   const[user,setUser] = useState([])
   const [display, setDisplay] = useState("block");
    const [loader, setLoader] = useState(false);

 const fetchUsers = () => {
        setLoader(true);
        setDisplay("none");

        apiServices.getallCustometrs()
            .then((res) => {
                setUser(res.data.data);
            })
            .catch((err) => {
                console.error("Failed to fetch organizers:", err);
            })
          
                setTimeout(() => {
                    setLoader(false);
                    setDisplay("block");
                }, 500); 
        
    };

 useEffect(() => {
       fetchUsers();
    }, []);
  
     const updateStatus = (id, status,userId) => {
            const data = { _id: id, status };
         
    
            apiServices.updateCustomerStatus(data)
                .then((res) => {
                    
                    toast.success(res.data.message || "Status updated");
    
                    // Re-fetch full data for simplicity and consistency
                   fetchUsers();
                })
                .catch((err) => {
                  
                    toast.error("Failed to update status");
                });
                let data1 = {
                    _id:userId,
                    status:status
                }
                console.log(data1)
            apiServices.updateUserStatus(data1)
            .then((res) =>{
                
                console.log(res.data.message)
            })
            .catch((err) =>{
                console.log(err)
            })
        };

    return (
       <>
       {loader?<Loader />:null}
        <div className="container mt-4" style={{display:display}}>
            <h2 className="mb-3">User Management</h2>
            <div className="table-responsive">
                <table className="table table-striped table-hover text-center align-middle shadow">
                    <thead className="table-dark">
                        <tr>
                            <th>Sr. No</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {user?.map((el, index) => (
                            <tr >
                                <td>{index + 1}</td>
                                <td>{el.userId?.name}</td>
                                <td>{el.userId?.email}</td>
                                 <td>User</td>
                                <td>
                                    <span className={`badge ${el.status === "Active" ? "bg-success" : "bg-danger"}`}>
                                        {el.status}
                                    </span>
                                </td>
                                <td>

                                     {el.status === "Active" ? (
                                            <button
                                                className="btn btn-danger"
                                                onClick={() => updateStatus(el._id, "Inactive",el.userId?._id)}
                                            >
                                                Inactivate
                                            </button>
                                        ) : (
                                            <button
                                                className="btn btn-success"
                                                onClick={() => updateStatus(el._id, "Active",el.userId?._id)}
                                            >
                                                Activate
                                            </button>
                                        )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
       </>
    );
}
