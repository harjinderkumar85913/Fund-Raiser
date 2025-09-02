import { useEffect, useState } from "react";
import apiServices from "../../../services/apiServices";
import { Link } from "react-router-dom";
import Loader from "../../pages/Loader";
import { toast } from "react-toastify";

export default function OrganizerList() {
    const [organizerData, setOrganizerData] = useState([]);
    const [display, setDisplay] = useState("block");
    const [loader, setLoader] = useState(false);

    const fetchOrganizers = () => {
        setLoader(true);
        setDisplay("none");

        apiServices.getallOrganizers()
            .then((res) => {
                setOrganizerData(res.data.data);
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
        fetchOrganizers();
    }, []);

    const updateStatus = (id, status,userId) => {
        const data = { _id: id, status };
       

        apiServices.updateOrganizerStatus(data)
            .then((res) => {
               
               toast.success(res.data.message || "Status updated");

                // Re-fetch full data for simplicity and consistency
                fetchOrganizers();
            })
            .catch((err) => {
                console.error("Error updating status:", err);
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
            {loader ? <Loader /> : null}
            <div className="container mt-4" style={{ display: display }}>
                <h2 className="mb-3">Organizer Management</h2>
                <div className="table-responsive">
                    <table className="table table-striped table-hover text-center align-middle shadow">
                        <thead className="table-dark">
                            <tr>
                                <th>Sr. No</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Image</th>
                                <th>Adhar Details</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {organizerData?.map((el, index) => (
                                <tr key={el._id}>
                                    <td>{index + 1}</td>
                                    <td>{el.userId?.name}</td>
                                    <td>{el.userId?.email}</td>
                                    <td>Organizer</td>
                                    <td>
                                        <ul>
                                            <li><a href={el.aadhaarFrontImage} target="_blank" rel="noopener noreferrer">Adhar Front Image</a></li>
                                            <li><a href={el.aadhaarBackImage} target="_blank" rel="noopener noreferrer">Adhar Back Image</a></li>
                                        </ul>
                                    </td>
                                    <td>
                                        <img
                                            className="rounded-circle"
                                            src={el.image}
                                            alt="Organizer"
                                            style={{ height: "100px", width: "100px", border: "2px solid #17A589" }}
                                        />
                                    </td>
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
