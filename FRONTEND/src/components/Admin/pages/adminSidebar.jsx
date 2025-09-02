import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Modal from "react-modal";

export default function AdminSidebar() {
  const nav = useNavigate();
  const [isModal, setisModal] = useState(false);
  const redirect = (path) => {
    nav(path);
  };
  const openModal = ()=> setisModal(true)
  const closeModal = ()=> setisModal(false)
  const handleLogout = ()=>{
  setisModal(false);
  nav("/login")

  }
  return (
    <div>
      <div className="row w-100">
        <div className="bg-dark text-light vh-100">
          <ul className="list-group gap-3 mt-3">
            <li className="list-group-item bg-dark border-0 p-0 w-100 ">
              <button
                onClick={() => {
                  redirect("/admin");
                }}
                className=" btn btn-light text-dark w-100 d-flex justify-content-center "
              >
                Dashboard
              </button>
            </li>
            <li className="list-group-item bg-dark border-0 p-0 w-100">
              <button
                onClick={() => {
                  redirect("/admin/manageCompaigns");
                }}
                className=" btn btn-light  text-dark w-100 d-flex justify-content-center "
              >
                Campaigns
              </button>
            </li>
            <li className="list-group-item bg-dark border-0 p-0 w-100">
              <button
                onClick={() => {
                  redirect("/admin/users");
                }}
                className=" btn btn-light  text-dark w-100 d-flex justify-content-center "
              >
                Users
              </button>
            </li>
             <li className="list-group-item bg-dark border-0 p-0 w-100">
              <button
                onClick={() => {
                  redirect("/admin/organizer");
                }}
                className=" btn btn-light  text-dark w-100 d-flex justify-content-center "
              >
               Organizers
              </button>
            </li>
             <li className="list-group-item bg-dark border-0 p-0 w-100">
              <button
                onClick={() => {
                  redirect("/admin/managecategory");
                }}
                className=" btn btn-light  text-dark w-100 d-flex justify-content-center "
              >
              Category
              </button>
            </li>
             <li className="list-group-item bg-dark border-0 p-0 w-100">
              <button
                onClick={() => {
                  redirect("/admin/manageDrives");
                }}
                className=" btn btn-light  text-dark w-100 d-flex justify-content-center "
              >
             Drives
              </button>
            </li>
             <li className="list-group-item bg-dark border-0 p-0 w-100">
              <button
                onClick={() => {
                  redirect("/admin/viewRequests");
                }}
                className=" btn btn-light  text-dark w-100 d-flex justify-content-center "
              >
                Requests
              </button>
            </li>
            <li className="list-group-item bg-dark border-0 p-0 w-100">
              <button
                onClick={() => {
                  redirect("/admin/donations");
                }}
                className=" btn btn-light  text-dark w-100 d-flex justify-content-center "
              >
                Donations
              </button>
            </li>
            <li className="list-group-item bg-dark border-0 p-0 w-100">
              <button
                onClick={() => {
                  redirect("/admin/announcements");
                }}
                className=" btn btn-light  text-dark w-100 d-flex justify-content-center "
              >
                Announcements
              </button>
            </li>
           
           
          </ul>
        </div>
      
      </div>

      <Modal 
      
     isOpen={isModal}
     onRequestClose = {closeModal}
     style={{
        content: {
          width: "350px",
          height: "180px",
          margin: "auto",
          padding: "0px",
          textAlign: "center",
          borderRadius: "10px",
          top: "40%",
          left: "30%",
          transform: "translate(-50%, -50%)",
        },
        overlay: {
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        },
      }}
     >
    
        <h3>Are you sure you want to logout?</h3>
        <div className="d-flex gap-2 justify-content-center">
            <button className="btn btn-secondary px-4" onClick={closeModal}>Cancel</button>
            <button className="btn btn-danger px-4" onClick={handleLogout}>Logout</button>
        

        </div>
        


     </Modal>
    </div>
  );
}
