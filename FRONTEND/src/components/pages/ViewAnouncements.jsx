import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import apiServices from "../../services/apiServices";
import Loader from "./Loader";

export default function ViewAnouncements() {
  const [anouncementData, setAnouncementData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [display, setDisplay] = useState("block");
  const nav = useNavigate();
  const params = useParams();
  const id = params.id;

  useEffect(() => {
    setDisplay("none");
    setLoader(true);
    let data = {
      addedById: id,
    };
    apiServices
      .getallAnouncementData(data)
      .then((res) => {
        setAnouncementData(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      });

    setTimeout(() => {
      setLoader(false);
      setDisplay("block");
    }, 500);
  }, []);

  return (
    <>
      <section className="news-detail-header-section text-center">
        <div className="section-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-12">
              <h1 className="text-white">View Anouncements</h1>
            </div>
          </div>
        </div>
      </section>

      {loader ? <Loader /> : null}

      <div className="mt-3 mb-3 container-fluid" style={{ display: display }}>
        <div className="row">
          {anouncementData?.map((el, index) => {
            if (el.status === "Active") {
              const createdAt = new Date(el.createdAt);
              const date = createdAt.toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              });
              const time = createdAt.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              });

              return (
                <div
                  key={index}
                  className="col-lg-3 col-md-6 col-12 mb-4 mt-3 mb-lg-0"
                >
                  <div className="featured-block"  style={{
                          backgroundColor: "#fff",
                          borderRadius: "10px",
                          overflow: "hidden",
                          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.7)", // Inline box shadow
                          padding: "20px",
                          textAlign: "center",
                        }}>
                    <div className="mb-4">
                      <div>🔔</div>
                      <div className="mt-2">👤 {el?.addedById.name}</div>
                    </div>

                    <h5 className="mt-3">{el.title}</h5>
                    <p>{el.message}</p>

                    <div>
                      📅 {date}
                     
                      <span className="ms-4">🕒 {time}</span>
                    </div>
                  </div>
                </div>
              );
            } else {
              return null;
            } 
          })}
        </div>
      </div>
    </>
  );
}
