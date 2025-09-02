import React, { useEffect, useState } from "react";
import apiServices from "../../../services/apiServices";
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

// Month names should be declared outside the component to prevent any reference errors
const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

import { toast } from "react-toastify";
import { Navigate } from "react-router-dom";
export default function AdminDashboard() {
const token = sessionStorage.getItem("token")
const [showRedirect,setShowRedirect] = useState(false)
  
   useEffect(() =>{
    if(!token){
      toast.error("Please Login First")
      const timer = setTimeout(() => {
        setShowRedirect(true)
      }, 500);
      return () => clearTimeout(timer)
    }
  },[token])
  
  if(!token && showRedirect){
    return <Navigate to={"/login"} />
  }
  if(!token) return null


    const [donationData, setDonationData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear()); // Current year
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [campainData, setCampaignData] = useState([])
    const [driveData,setDriveData] = useState([])
    const[categoryData,setCategoryData] = useState([])
    const[anouncementData,setAnouncementData] = useState([])
    const[organizerData,setOrganizerData] = useState([])
    const[userData,setUserData] = useState([])
    useEffect(() => {
        apiServices.getallCompaignData()
            .then((res) => {
                setCampaignData(res.data.data.length)
            }, [])
    }, [])

    useEffect(() => {
        apiServices.getallCustometrs()
            .then((res) => {
                setUserData(res.data.data.length)
            }, [])
    }, [])

    useEffect(() => {
        apiServices.getallOrganizers()
            .then((res) => {
                setOrganizerData(res.data.data.length)
            }, [])
    }, [])

useEffect(() => {
        apiServices.getallAnouncementData()
            .then((res) => {
               setAnouncementData(res.data.data.length)
            }, [])
    }, [])

    useEffect(() => {
        apiServices.getallDerives()
            .then((res) => {
               setDriveData(res.data.data.length)
            }, [])
    }, [])
    useEffect(() => {
        apiServices.getallCategory()
            .then((res) => {
               setCategoryData(res.data.data.length)
            }, [])
    }, [])
    useEffect(function () {
        apiServices.getallDonationData()
            .then(function (res) {
                const allData = res.data.data;
                setDonationData(allData);

                // Filter initially by the selected year
                const filtered = filterByYear(allData, selectedYear);
                setFilteredData(filtered);
            })
            .catch(function (err) {
                console.error(err.message);
                setError("Failed to fetch data.");
            })
            .finally(function () {
                setLoading(false);
            });
    }, []);

    useEffect(function () {
        const filtered = filterByYear(donationData, selectedYear);
        setFilteredData(filtered);
    }, [selectedYear, donationData]);

    function filterByYear(data, year) {
        return data.filter(function (item) {
            const date = new Date(item.createdAt);
            return date.getFullYear() === year;
        });
    }

    // Group donations by month and calculate the total amount for each month
    const groupDonationsByMonth = (data) => {
        const monthlyData = Array(12).fill(0); // Array for 12 months

        data.forEach((donation) => {
            const month = new Date(donation.createdAt).getMonth(); // Get the month (0-11)

            // Convert donation.amount to number before summing
            const amount = parseFloat(donation.amount) || 0; // Ensure it's a valid number

            monthlyData[month] += amount; // Sum donations for each month
        });

        return monthlyData.map((amount, idx) => ({
            month: monthNames[idx],  // Use month name for the label
            amount: amount
        }));
    };

    // Get monthly donation totals
    const chartData = groupDonationsByMonth(filteredData);

    return (

        <>
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="row">
                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                <div className="featured-block text-center" style={{
                                    backgroundColor: "#fff",
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.7)", // Inline box shadow
                                    padding: "20px",
                                    textAlign: "center",
                                }}>

                                    <i class="bi bi-megaphone fs-1 mt-2"></i>
                                    <p className="featured-block-text">
                                        Total <strong>Campaigns</strong>
                                        <br />
                                        <span className="display-6">{campainData}</span>
                                    </p>

                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                <div className="featured-block text-center" style={{
                                    backgroundColor: "#fff",
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.7)", // Inline box shadow
                                    padding: "20px",
                                    textAlign: "center",
                                }}>

                                    <i class="bi bi-heart-fill fs-1 mt-2"></i>
                                    <p className="featured-block-text">
                                        Total <strong>Drives</strong>
                                        <br />
                                        <span className="display-6">{driveData}</span>
                                    </p>

                                </div>
                            </div>
                             <div className="col-lg-4 col-md-6 col-12 mb-4">
                                <div className="featured-block text-center" style={{
                                    backgroundColor: "#fff",
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.7)", // Inline box shadow
                                    padding: "20px",
                                    textAlign: "center",
                                }}>

                                    <i class="bi bi-collection fs-1 mt-2"></i>
                                    <p className="featured-block-text">
                                        Total <strong>Categories</strong>
                                        <br />
                                        <span className="display-6">{categoryData}</span>
                                    </p>

                                </div>
                            </div>

                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                <div className="featured-block text-center" style={{
                                    backgroundColor: "#fff",
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.7)", // Inline box shadow
                                    padding: "20px",
                                    textAlign: "center",
                                }}>

                                    <i class="bi bi-bell fs-1 mt-2"></i>
                                    <p className="featured-block-text">
                                        Total <strong>Anouncements</strong>
                                        <br />
                                        <span className="display-6">{anouncementData}</span>
                                    </p>

                                </div>
                            </div>

                             <div className="col-lg-4 col-md-6 col-12 mb-4">
                                <div className="featured-block text-center" style={{
                                    backgroundColor: "#fff",
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.7)", // Inline box shadow
                                    padding: "20px",
                                    textAlign: "center",
                                }}>

                                 <i class="bi bi-person-fill-gear fs-1"></i>
                                    <p className="featured-block-text">
                                        Total <strong>Organisers</strong>
                                        <br />
                                        <span className="display-6">{organizerData}</span>
                                    </p>

                                </div>
                            </div>

                              <div className="col-lg-4 col-md-6 col-12 mb-4">
                                <div className="featured-block text-center" style={{
                                    backgroundColor: "#fff",
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.7)", // Inline box shadow
                                    padding: "20px",
                                    textAlign: "center",
                                }}>

                                 <i class="bi bi-person fs-1 mt-2"></i>
                                    <p className="featured-block-text">
                                        Total <strong>Users</strong>
                                        <br />
                                        <span className="display-6">{userData}</span>
                                    </p>

                                </div>
                            </div>



                        </div>
                    </div>
                </div>

            </div>
            <div style={{ padding: "20px" }}>
                <h2>Donation Records</h2>

                {/* Filters */}
                <div style={{ marginBottom: "20px" }}>
                    <label>Year: </label>
                    <input
                        type="number"
                        value={selectedYear}
                        onChange={function (e) { setSelectedYear(Number(e.target.value)); }}
                        min="2000"
                        max="2100"
                    />
                </div>

                {/* Error or Loading */}
                {loading ? (
                    <p>Loading donations...</p>
                ) : error ? (
                    <p style={{ color: "red" }}>{error}</p>
                ) : (
                    <div>


                        {/* Bar Chart */}
                        <div style={{ marginTop: "30px" }}>
                            <h3>Monthly Donation Trend</h3>
                            <ResponsiveContainer width="100%" height={400}>
                                <BarChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="month" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="amount" fill="#8884d8" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
