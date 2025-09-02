import { use, useEffect } from "react"
import { useState } from "react"
import { toast } from "react-toastify"
import { useNavigate, useParams } from "react-router-dom"
import apiServices from "../../../services/apiServices"
import Loader from "../../pages/Loader"


export default function OrganizerViewDonations() {
    const [donationData, setDonationData] = useState([])
    const [loader, setLoader] = useState(false)
    const [display, setDisplay] = useState("block")
    const nav = useNavigate()
    const params = useParams()
    const id = params.id

    // Function to format date and time
    const formatDateAndTime = (dateString) => {
        const date = new Date(dateString)
        const options = { year: 'numeric', month: 'long', day: 'numeric' }
        const formattedDate = date.toLocaleDateString(undefined, options)
        const formattedTime = date.toLocaleTimeString()
        
        return { formattedDate, formattedTime }
    }

    useEffect(() => {
        setDisplay("none")
        setLoader(true)
        let data = {
            organizerId: sessionStorage.getItem("organizerId")
        }
        apiServices.getallDonationData(data)
            .then((res) => {
                setDonationData(res.data.data)
            })
            .catch((err) => {
                console.log(err)
            })
        setTimeout(() => {
            setLoader(false)
            setDisplay("block")
        }, 500)
    }, [])

    return (
        <>
            <section className="news-detail-header-section text-center">
                <div className="section-overlay" />
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 col-12">
                            <h1 className="text-white">View Donations</h1>
                        </div>
                    </div>
                </div>
            </section>
            {loader ? <Loader /> : null}
            <div className="mt-3 mb-3 container" style={{ display: display }}>
                <div className="row">
                    {
                        donationData?.map((el) => {
                            const { formattedDate, formattedTime } = formatDateAndTime(el.createdAt)
                            return (
                                <div key={el.id} className="col-lg-3 col-md-6 col-12 mb-4 mt-3 mb-lg-0 h-75">
                                    <div className="featured-block" style={{
                          backgroundColor: "#fff",
                          borderRadius: "10px",
                          overflow: "hidden",
                          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.7)", // Inline box shadow
                          padding: "20px",
                          textAlign: "center",
                        }}>
                                        <div className="mt-2">👤 {el?.organizerId?.name}</div>
                                        <h5 className="mt-3">{el?.campaignId?.title}</h5>
                                        <p>₹ {el.amount}</p>
                                        <p> 📅 {formattedDate} </p>
                                        <p>🕒  {formattedTime}</p>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </>
    )
}
