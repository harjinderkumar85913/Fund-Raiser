import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import Loader from "../pages/Loader"
import apiServices from "../../services/apiServices"

export default function UserChangePassword() {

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
            _id: sessionStorage.getItem("customerId")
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
            {loader ? <Loader /> : null}
            <div style={{ display: display }}>
                <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
                    <div className="form-container p-4 rounded shadow bg-white" style={{ width: "600px" }}>
                        <h2 className="text-center mb-4">Update Profile</h2>

                        <form onSubmit={updateData}>
                            <div className="mb-3">
                                <label className="form-label">Old Password</label>
                                <input type="password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} required className="form-control" />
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
