import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
import apiServices from "../../services/apiServices"
import Loader from "../pages/Loader";


export default function Login() {
  const boxStyle = {
    backgroundColor: "white",
    width: "500px",
    borderRadius: "10px",
    padding: "30px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    overflow: "hidden",
  };

  const buttonStyle = {
    width: "100%",
    backgroundColor: "#17A589",
    color: "white",
    fontWeight: "bold",
    padding: "12px",
    fontSize: "18px",
    borderRadius: "8px",
    border: "none",
    transition: "0.3s",
  };

  useEffect(() => {
    document.body.style.background = "#f4f4f4";
    document.body.style.minHeight = "100vh";
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    return () => {
      document.body.style = ""; // Reset on unmount
    };
  }, []);

  const [isLogin, setIsLogin] = useState(true);
 
  const [mail, setMail] = useState("");
   const[email,setEmail] = useState("")
  const [password, setPassword] = useState("");
  const[loader,setLoader] = useState(false)
  const[display,setDisplay] = useState("block")
  const [confirm, setConfirm] = useState("");



  // New signup fields:
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const nav = useNavigate();

  // LOGIN
  const handleLogin = (e) => {
    e.preventDefault();
   
    let data = {
      email: email,
      password: password,
    };
      setLoader(true)
      setDisplay("none")
      apiServices.login(data)
      .then((res) => {
        if (res.data.success) {
          
          sessionStorage.setItem("token", res.data.token);
         console.log(res.data.token)
          sessionStorage.setItem("name", res.data.data.name);
          sessionStorage.setItem("userId", res.data.data._id);
          
          sessionStorage.setItem("userType", res.data.data.userType);

          if (res.data.data.userType === 1) {
            toast.success(res.data.message);
            setTimeout(() => {
              
              nav("/admin");
            }, 2000);
          } else if (res.data.data.userType === 2) {
            if (res.data.data.status==="Active") {
              sessionStorage.setItem("customerId", res.data.data._id);
              toast.success(res.data.message);
              setTimeout(() => {
               
                nav("/");
              }, 2000);
            } else {
              toast.error("You need admin approval! Please wait for approval");
              
                sessionStorage.removeItem("token")
             
            }
          } else if (res.data.data.userType === 3) {
            if (res.data.data.status==="Active") {
              sessionStorage.setItem("organizerId", res.data.data._id);
             
              toast.success(res.data.message);
              setTimeout(() => {
               
                nav("/organizer");
              }, 2000);
            } else {
              toast.error("You need admin approval! Please wait for approval");
              sessionStorage.removeItem("token")
            }
          }
        } else {
          
          toast.error(res.data.message);
          
        }
      })
      .catch((err) => {
        toast.error(err.message, { position: 'top-center' });
        
      });
      setTimeout(() => {
        setLoader(false)
        setDisplay("block")
      },1000);
  };


  // SIGNUP
  const signUp = () => {
  // Validate 
    

    // payload
   const data = {
    name:name,
    email:email,
    password:password,
    phone:phone,
    address:address
   }

   setLoader(true)
   setDisplay("none")
    apiServices
      .register(data)
      .then((res) => {
        if (res.data.success) {
          toast.success(res.data.message);
         setTimeout(() => {
          setIsLogin(true)
          nav("/login")
         }, 1500);
        }
        else{
          toast.error(res.data.message)
        }
  })
  .catch((err)=>{
    toast.error(err?.message)
  })
     setTimeout(() => {
           setLoader(false)
           setDisplay("block")
           setName("")
           setEmail("")
           setPassword("")
           setAddress("")
           setPhone("")
         }, 1500);   
  };

  return (
  <>
   <section className="news-detail-header-section text-center">
        <div className="section-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-12">
              <h1 className="text-white">Login/Register</h1>

            </div>
          </div>
        </div>
      </section>
  {loader?<Loader />:null}
  <div style={{display:display}}>

      <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div style={boxStyle} className="form w-50 rounded mb-5">
        {/* Toggle Buttons */}
        <div className="buttons d-flex p-1">
          <button
            className="text-white fw-bold m-2 w-100 rounded border-0 py-2"
            style={{
              backgroundColor: isLogin ? "#17A589" : "#D5D8DC",
              transition: "0.3s",
              cursor: "pointer",
            }}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className="text-light fw-bold m-2 w-100 rounded border-0 py-2"
            style={{
              backgroundColor: !isLogin ? "#17A589" : "#D5D8DC",
              transition: "0.3s",
              cursor: "pointer",
            }}
            onClick={() => setIsLogin(false)}
          >
            SignUp
          </button>
        </div>

        {/* Sliding Forms Container */}
        <div
          className="position-relative overflow-hidden"
          style={{ width: "100%", height: "100%" }}
        >
          <div
            className="d-flex transition-transform"
            style={{
              width: "200%",
              transform: isLogin ? "translateX(0%)" : "translateX(-50%)",
              transition: "transform 0.5s ease-in-out",
            }}
          >
            {/* LOGIN FORM */}
            <div style={{ width: "50%" }} className="forms m-4">
              <h2 className="text-dark text-center mb-4">Login Form</h2>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control mb-3 p-3"
                type="email"
                placeholder="Email Address"
              />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control mb-3 p-3"
                type="password"
                placeholder="Password"
              />
              <div className="d-flex justify-content-end mb-3">
               
              </div>
              <button
                onClick={handleLogin}
                className="btn btn-warning d-block mx-auto text-light mt-2"
                style={buttonStyle}
              >
                Login
              </button>
              
              <p className="d-flex justify-content-center mt-3">
                Want to become an Organizer?{" "}
                <Link
                  to="/become-organizer"
                  className="ms-1"
                  style={{ color: "#17A589", fontWeight: "bold", textDecoration: "none" }}
                >
                  Apply Now
                </Link>
              </p>
            </div>

            {/* SIGNUP FORM */}
            <div style={{ width: "50%" }} className="forms m-4">
              <h2 className="text-dark text-center mb-4">SignUp Form</h2>
              <label>Name </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-control mb-3 p-3"
                type="text"
                placeholder="Your Name"
              />
               <label>Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control mb-3 p-3"
                type="tel"
                placeholder="Your Email"
              />
               <label>Password</label>
              <input
                value={password}
                onChange={(e) =>setPassword(e.target.value)}
                className="form-control mb-3 p-3"
                type="password"
                placeholder="Your Password"
              />
               <label>Phone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="form-control mb-3 p-3"
                type="text"
                placeholder="Your Phone"
                maxLength={10}
                minLength={10}
              />
               <label>Address</label>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="form-control mb-3 p-3"
                type="text"
                placeholder="Your Address"
              />
             
              <button
                onClick={signUp}
                className="btn d-block mx-auto mt-3"
                style={buttonStyle}
              >
                SignUp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  </>
  );
}
