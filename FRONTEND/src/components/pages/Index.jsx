import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import apiServices from "../../services/apiServices";
export default function Index(){
  const[categoryData,setCategoryData] = useState([])
   useEffect(() => {
      
      apiServices.getallCategory()
        .then((res) => {
          setCategoryData(res.data.data);
        })
        .catch((err) => {
          console.log(err);
        });
      
    }, []);
    return(
        <>
        <>
  <section className="hero-section hero-section-full-height">
    <div className="container-fluid">
      <div className="row">
        <div className="col-lg-12 col-12 p-0">
          <div
            id="hero-slide"
            className="carousel carousel-fade slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img
                  src="assets/images/slide/volunteer-helping-with-donation-box.jpg"
                  className="carousel-image img-fluid"
                  alt="..."
                />
                <div className="carousel-caption d-flex flex-column justify-content-end">
                  <h1>be a Kind Heart</h1>
                  <p>Professional charity theme based on Bootstrap 5.2.2</p>
                </div>
              </div>
              <div className="carousel-item">
                <img
                  src="assets/images/slide/volunteer-selecting-organizing-clothes-donations-charity.jpg"
                  className="carousel-image img-fluid"
                  alt="..."
                />
                <div className="carousel-caption d-flex flex-column justify-content-end">
                  <h1>Non-profit</h1>
                  <p>You can support us to grow more</p>
                </div>
              </div>
              <div className="carousel-item">
                <img
                  src="assets/images/slide/medium-shot-people-collecting-donations.jpg"
                  className="carousel-image img-fluid"
                  alt="..."
                />
                <div className="carousel-caption d-flex flex-column justify-content-end">
                  <h1>Humanity</h1>
                  <p>Please tell your friends about our website</p>
                </div>
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#hero-slide"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon" aria-hidden="true" />
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#hero-slide"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true" />
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section className="section-padding">
    <div className="container">
      <div className="row">
        <div className="col-lg-10 col-12 text-center mx-auto">
          <h2 className="mb-5">Browse Categories</h2>
        </div>
        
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
    </div>
  </section>
</>

        </>
    )
}