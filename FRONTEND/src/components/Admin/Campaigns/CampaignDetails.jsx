
import { useLocation, useParams } from "react-router-dom"
export default function CampaignDetails(){
    const location = useLocation();
    const {el} = location.state;
    const {id} = useParams();
    console.log("Received campaign details:", el);
    if (!el) {
        return <h2 className="text-danger">Campaign not found!</h2>;
    }

    return(
        <div className="container mt-4">
        <h2>Campaign Details (ID: {id})</h2>
        <div className="card p-3">
            <h3>{el.name}</h3>
            <p><strong>Organizer:</strong> {el.organizer}</p>
            <p><strong>Status:</strong> {el.status}</p>
            <p><strong>Goal Amount:</strong> {el.goal}</p>
            <p><strong>Raised Amount:</strong> {el.raised}</p>
            <p><strong>Description:</strong> {el.description || "No description available."}</p>
        </div>
    </div>
    )
}