import { useEffect, useState } from "react";
import apiServices from "../../../services/apiServices";

export default function AnnouncementList() {
  const [anouncementData, setAnouncementData] = useState([]);

  useEffect(() => {
    apiServices.getallAnouncementData().then((res) => {
      setAnouncementData(res.data.data);
    });
  }, []); // 🛠 Added empty dependency array to avoid repeated calls

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center fw-bold text-primary">Announcements</h2>

      <div className="table-responsive">
        <table className="table table-hover table-bordered text-center align-middle shadow-sm">
          <thead className="table-dark">
            <tr>
              <th>Sr. No</th>
              <th>Title</th>
              <th>Message</th>
              <th>Date</th>
              <th>Time</th> {/* Added Time Column */}
            </tr>
          </thead>
          <tbody>
            {anouncementData.map((el, index) => {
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
                <tr key={el.id}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{el.title}</td>
                  <td className="text-muted">{el.message}</td>
                  <td className="text-secondary">{date}</td>
                  <td className="text-secondary">{time}</td> {/* Show Time */}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
