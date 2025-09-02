
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import CampaignDetails from "./CampaignDetails";
export default function CampaignList(){
    const nav = useNavigate();
    const changeStatus = ()=>{
        
    }
    const campaigns = [
        {
          id: 1,
          name: "Save the Rainforest",
          organizer: "John Doe",
          status: "Pending",
          goal: "$10,000",
          raised: "$2,500",
        },
        {
          id: 2,
          name: "Clean Water Initiative",
          organizer: "Jane Smith",
          status: "Approved",
          goal: "$5,000",
          raised: "$4,000",
        },
        {
          id: 3,
          name: "Food for the Needy",
          organizer: "Alice Johnson",
          status: "Rejected",
          goal: "$8,000",
          raised: "$1,200",
        },
      ];
    return(
        <div className="container mt-4">
            <h2>Campaign Management</h2>
            <div className="table-responsive">
                <table className="table table-bordered">
                    <thead className="table-dark text-dark">
                        <th>#</th>
                        <th>Campaign Name</th>
                        <th>Organizer</th>
                        <th >Status</th>
                        <th>Goal Amount</th>
                        <th>Raised Amount</th>
                        <th>Actions</th>
                    </thead>
                    <tbody>
                        {campaigns.map((el,index)=>(
                            <tr key={index}>
                                <td>{index+1}</td>
                                <td>{el.name}</td>
                                <td>{el.organizer}</td>
                                <td>
                                    <span 
                                    className={`badge ${el.status==="Approved"?"bg-success":"bg-warning"}`}
                                    >{el.status}

                                    </span>
                                </td>
                                <td>{el.goal}</td>
                                <td>{el.raised}</td>
                                <td>
                                <button onClick={()=>nav(`/admin/campaignDetails/${el.id}`, {state: {el}})}   className="btn btn-primary btn-sm mx-1">Edit</button>
                                <button className="btn btn-danger btn-sm mx-1">Delete</button>
                                <button onClick={changeStatus} className={`btn btn-sm mx-1  ${el.status=== "Pending"?"btn-success":"d-none"}`}>Approve</button>
                                </td>
                            </tr>
                        ))}
                        

            
                    </tbody>
                </table>
            </div>

        </div>
        
    )
}