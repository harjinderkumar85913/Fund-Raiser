import { useEffect } from "react";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import apiServices from "../../services/apiServices";
import Loader from "./Loader";

export default function ViewCategories() {
  const [categoryData, setCategoryData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [display, setDisplay] = useState("block");
  const nav = useNavigate();

  useEffect(() => {
    setDisplay("none");
    setLoader(true);
    apiServices.getallCategory()
      .then((res) => {
        setCategoryData(res.data.data);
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
              <h1 className="text-white">View Categories</h1>
            </div>
          </div>
        </div>
      </section>
      {loader ? <Loader /> : null}
      <div className="mt-3 mb-3 container" style={{ display: display }}>
        <div className="row">
          {
            categoryData?.map((el) => (
              <>
                {
                  el.status === "Active" ? (
                    <div className="col-lg-3 col-md-6 col-12 mb-4 mb-lg-0">
                      <div
                        className="featured-block mx-auto"
                        style={{
                          backgroundColor: "#fff",
                          borderRadius: "10px",
                          overflow: "hidden",
                          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.7)", // Inline box shadow
                          padding: "20px",
                          textAlign: "center",
                        }}
                      >
                        <img
                          src={el.image}
                          className="featured-block-image img-fluid"
                          alt=""
                          style={{ maxWidth: "100%", height: "auto", borderRadius: "10px" }}
                        />
                        <h5>{el.categoryName}</h5>
                        <p>{el.description}</p>

                        <Link to={"/viewDrives/" + el._id}>
                          <button className="btn btn-outline-primary" style={{ width: "35%" }}>
                            Drives
                          </button>
                        </Link>
                        <Link to={"/viewCompaign/" + el._id}>
                          <button className="btn btn-outline-secondary ms-4">
                            Compaign
                          </button>
                        </Link>
                      </div>
                    </div>
                  ) : null
                }
              </>
            ))
          }
        </div>
      </div>
    </>
  );
}
