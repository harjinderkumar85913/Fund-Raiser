import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import Loader from "../../pages/Loader"
import apiServices from "../../../services/apiServices"

export default function UpdateOrganizerProfile() {

    const [name, setName] = useState("")
    const [phone, setPhone] = useState("")
    const [address, setAddress] = useState("")
    const [loader, setLoader] = useState(false)
    const [display, setDisplay] = useState("block")
    const [image, setImage] = useState("")
    const [prevImage, setPrevImage] = useState([])
    const nav = useNavigate()

    useEffect(() => {
        setLoader(true)
        setDisplay("none")
        let data = {
            _id: sessionStorage.getItem("organizerId")
        }
        apiServices.getsingleUsers(data)
            .then((res) => {
                setName(res.data.data.name)

            })
        let data1 = {
            userId: sessionStorage.getItem("organizerId")
        }
        apiServices.getsingleOrganizer(data1)
            .then((res) => {
                setPhone(res.data.data.phone)
                setAddress(res.data.data.address)
                setPrevImage(res.data.data.image)
            })
        setTimeout(() => {
            setLoader(false)
            setDisplay("block")
        }, 500);
    }, [])

    const updateData = (e) => {
        e.preventDefault()
        let data1 = {
            name: name,
            _id: sessionStorage.getItem("organizerId")
        }

        apiServices.updateUserData(data1)

            .then((res) => {
                if (res.data.success == true) {
                    console.log(res.data.message)


                }
                else {
                    toast.error(res.data.message)

                }

                setTimeout(() => {
                    setLoader(false)
                    setDisplay("block")
                }, 500);
            }, [])
       let data = new FormData()
       data.append("phone",phone)
       data.append("address",address)
       data.append("image",image)
       data.append("userId",sessionStorage.getItem("organizerId"))
        setLoader(true)
        setDisplay("none")
        apiServices.updateOrganizerData(data)
            .then((res) => {
                if (res.data.success == true) {
                    toast.success(res.data.message)
                    setDisplay("block")
                    setLoader(false)
                    nav("/organizer/profile")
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
                            <h1 className="text-white">Update Profile</h1>
                        </div>
                    </div>
                </div>
            </section>
            {loader ? <Loader /> : null}
            <div style={{ display: display }}>
                <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
                    <div className="form-container p-4 rounded shadow bg-white" style={{ width: "600px" }}>
                        <h2 className="text-center mb-4">Update Profile</h2>

                        <form onSubmit={updateData}>
                            <div className="mb-3">
                                <label className="form-label">Name</label>
                                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Name" className="form-control" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Phone</label>
                                <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="Name" className="form-control" />
                            </div>
                            <div className="mb-3">
                                <img src={prevImage} style={{ height: "100px", width: "180px" }}></img>
                            </div>

                             <div className="mb-3">
                                <label className="form-label">Image</label>
                                <input type="file"  onChange={(e) => setImage(e.target.files[0])} placeholder="Name" className="form-control" />
                            </div>





                            <div className="mb-3">
                                <label className="form-label">Address</label>
                                <textarea type="text" value={address} onChange={(e) => setAddress(e.target.value)} required className="form-control" />
                            </div>
                            <button type="submit" className="btn btn-primary w-100">Save</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
