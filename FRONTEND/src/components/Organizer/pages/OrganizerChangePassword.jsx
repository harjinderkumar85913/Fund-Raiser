import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import apiServices from "../../../services/apiServices"
import Loader from "../../pages/Loader"

export default function OrganizerChangePassword() {

    const [oldPassword, setOldPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [loader, setLoader] = useState(false)
    const [display, setDisplay] = useState("block")
    const nav = useNavigate()



    const updateData = (e) => {
        e.preventDefault()

        let data = {
            currentPassword: oldPassword,
            newPassword: newPassword,
            confirmPassword: confirmPassword,
            _id: sessionStorage.getItem("organizerId")
        }
        setLoader(true)
        setDisplay("none")
        apiServices.userChangePassword(data)
            .then((res) => {
                if (res.data.success == true) {
                    toast.success(res.data.message)
                    setDisplay("block")
                    setLoader(false)
                    nav("/profile")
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
                            <h1 className="text-white">Change Password</h1>
                        </div>
                    </div>
                </div>
            </section>
            {loader ? <Loader /> : null}
            <div style={{ display: display }}>
                <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
                    <div className="form-container p-4 rounded shadow bg-white" style={{ width: "600px" }}>
                        <h2 className="text-center mb-4">Change Password</h2>

                        <form onSubmit={updateData}>
                            <div className="mb-3">
                                <label className="form-label">Old Password</label>
                                <input type="password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} required  className="form-control" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">New Password</label>
                                <input  type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required  className="form-control" />
                            </div>

                             <div className="mb-3">
                                <label className="form-label">Confirm Password</label>
                                <input  type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required  className="form-control" />
                            </div>







                            
                            <button type="submit" className="btn btn-primary w-100">Save</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
