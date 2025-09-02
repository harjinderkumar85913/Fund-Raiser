import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import apiServices from "../../services/apiServices";
import Loader from "./Loader";

export default function ViewCompaign() {
  const [compaignData, setCompaignData] = useState([]);
  const [amounts, setAmounts] = useState({});
  const [visibleInputs, setVisibleInputs] = useState({});
  const [loader, setLoader] = useState(false);
  const [display, setDisplay] = useState("block");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const params = useParams();
  const id = params.id;

  // Check for customerId from sessionStorage
  const customerId = sessionStorage.getItem("customerId");

  useEffect(() => {
    setDisplay("none");
    setLoader(true);
    const data = { categoryId: id };
    apiServices
      .getallCompaignData(data)
      .then((res) => {
        setCompaignData(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      });

    setTimeout(() => {
      setLoader(false);
      setDisplay("block");
    }, 500);
  }, [id]);

  const handlePayment = (campaignId, organizerId) => {
    // Check if customerId is empty
   if (!customerId || customerId.trim() === "") {
      toast.error("Please log in to make a donation");
      return; // Stop further execution if the user is not logged in
    }

    const amount = Number(amounts[campaignId]);

    if (!amount || isNaN(amount) || amount <= 0) {
      toast.error("Please enter a valid donation amount");
      return;
    }

    const data = {
      _id: campaignId,
      raisedAmount: amount,
      step: "order",
    };

    apiServices
      .payCompaign(data)
      .then((res) => {
        if (res.data.success) {
          setLoading(true);
          const order = res.data.order;
          const options = {
            key: "rzp_test_IfhAqGdtgoZXyq", // Replace with actual Razorpay key
            amount: amount * 100,
            currency: "INR",
            name: "Acme Corp",
            description: "Donation",
            order_id: order.id,
            handler: function (response) {
              let confirmData = {
                userId: customerId, // Using sessionStorage to get the userId
                campaignId: campaignId,
                organizerId: organizerId,
                amount: amount,
                step: "confirm",
              };
              apiServices.payCompaign(confirmData)
                .then((res) => {
                  if (res.data.success) {
                    toast.success(res.data.message);
                    nav("/viewDonations");
                  } else {
                    nav("/viewDonations");
                  }
                })
                .catch((err) => {
                  toast.error(err.message);
                  console.log(err);
                });
            },
            prefill: {
              name: "Mohit Kumar",
              email: "mohit@gmail.com",
              contact: "1234567890",
            },
            theme: {
              color: "#3399cc",
            },
          };
          const rzp1 = new window.Razorpay(options);
          rzp1.open();

          // Clear input and hide field
          setAmounts((prev) => ({ ...prev, [campaignId]: "" }));
          setVisibleInputs((prev) => ({ ...prev, [campaignId]: false }));
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        toast.error(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      <section className="news-detail-header-section text-center">
        <div className="section-overlay" />
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-12">
              <h1 className="text-white">View Compaigns</h1>
            </div>
          </div>
        </div>
      </section>

      {loader ? <Loader /> : null}

      <div className="mt-3 mb-3 container" style={{ display: display }}>
        <div className="row">
          {compaignData?.map((el) =>
            el.status === "Active" && el.approvalStatus == "Accepted" ? (
              <div
                key={el._id}
                className="col-lg-4 col-md-6 col-12 mb-4 mt-3 mb-lg-0"
              >
                <div
                  className="featured-block h-100 rounded-4"
                  style={{
                    backgroundColor: "#fff",
                    borderRadius: "10px",
                    overflow: "hidden",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.7)", // Inline box shadow
                    padding: "20px",
                    textAlign: "center",
                  }}
                >
                  <div className="mb-2">
                    <i className="bi bi-calendar-event text-info"></i> {el.startDate}
                    <i
                      className="bi bi-hourglass-split text-danger"
                      style={{ marginLeft: "20px" }}
                    ></i>{" "}
                    {el.endDate}
                  </div>
                  <div className="mb-2">
                    <span className="me-5">🎯 {el.goalAmount}</span>
                    <span>💰 {el.raisedAmount}</span>
                  </div>

                  <img
                    src={el.image}
                    className="featured-block-image img-fluid"
                    alt=""
                  />

                  <h5 className="mt-3">{el.title}</h5>
                  <p>{el.description}</p>

                  {/* Input and Submit Button */}
                  {visibleInputs[el._id] && el.raisedAmount < el.goalAmount && (
                    <>
                      <input
                        type="number"
                        className="form-control"
                        value={amounts[el._id] || ""}
                        onChange={(e) =>
                          setAmounts({
                            ...amounts,
                            [el._id]: e.target.value,
                          })
                        }
                        placeholder="Enter amount to donate"
                      />
                      <button
                        className="btn btn-outline-success mt-2"
                        onClick={() => handlePayment(el._id, el?.addedById._id)}
                      >
                        Submit Donation
                      </button>
                    </>
                  )}

                  {/* Initial Donate Button */}
                  {!visibleInputs[el._id] && el.raisedAmount < el.goalAmount && (
                    <button
                      className="btn btn-outline-success mt-3"
                      onClick={() =>
                        setVisibleInputs((prev) => ({
                          ...prev,
                          [el._id]: true,
                        }))
                      }
                    >
                      Donate
                    </button>
                  )}
                </div>
              </div>
            ) : null
          )}
        </div>
      </div>
    </>
  );
}
