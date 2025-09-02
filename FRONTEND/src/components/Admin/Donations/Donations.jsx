import { useEffect, useState } from "react";
import apiServices from "../../../services/apiServices";

export default function DonationList() {
    const[donationData,setDonationData] = useState([])

    useEffect(() =>{
      apiServices.getallDonationData()
      .then((res) =>{
        setDonationData(res.data.data)
      })
    },[])
    return (
      <div className="container mt-4">
        <h2 className="mb-4 text-center fw-bold text-primary">Donation Records</h2>
        <div className="table-responsive">
          <table className="table table-hover table-bordered text-center align-middle shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Donor Name</th>
                <th>Email</th>
                <th>Campaign Name</th>
                <th>Amount Donated</th>
              <th>Organizer Name</th>
               <th>Organizer Email</th>
              </tr>
            </thead>
            <tbody>
              {donationData.map((el, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{el.userId?.name}</td>
                  <td className="text-muted">{el.userId?.email}</td>
                  <td>
                    <span className="badge bg-info text-dark">{el.campaignId?.title}</span>
                  </td>
                  <td>
                    <span className="fw-bold text-success">{el.amount}</span>
                  </td>
                 <td>
                    <span className="fw-bold ">{el.organizerId?.name}</span>
                  </td>
                   <td>
                    <span className="fw-bold ">{el.organizerId?.email}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
  