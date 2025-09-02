import { useEffect, useState } from "react";
import apiServices from "../../../services/apiServices";
import { Link, useParams } from "react-router-dom";

export default function AdharDetails() {
  const params = useParams()
   const id = params.id

    return (
        <div className="container mt-4">
            <h2 className="mb-3">Adhar Details</h2>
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
                            <tr >
                                <td>{index + 1}</td>
                                <td>{el.userId?.name}</td>
                                <td>{el.userId?.email}</td>
                                <td>Organizer</td>
                                 <td><a href={el.aadhaarFrontImage}>click</a></td>
                                  <td><img className="rounded-circle"  src={el.image} style={{height:"100px",width:"100px",border:"2px solid #17A589"}}/></td>
                                <td>
                                    <span className={`badge ${el.status === "Active" ? "bg-success" : "bg-danger"}`}>
                                        {el.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
