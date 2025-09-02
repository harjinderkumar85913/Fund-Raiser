import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function CampaignCard({ campaign, onEdit, onDelete }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/organizer/campaign/${campaign.id}`);
  };

  return (
    <div className="col-lg-4 col-md-6 col-12 mb-4 mb-lg-0" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      <div className="custom-block-wrap">
        <img
          src={campaign.image}
          className="custom-block-image img-fluid"
          alt={campaign.title}
        />
        <div className="custom-block">
          <div className="custom-block-body">
            <h5 className="mb-3">{campaign.title}</h5>
            <p>{campaign.description}</p>
            <div className="progress mt-4">
              <div
                className="progress-bar"
                style={{ width: `${(campaign.raised / campaign.goal) * 100}%` }}
                role="progressbar"
                aria-valuenow={(campaign.raised / campaign.goal) * 100}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
            <div className="d-flex align-items-center my-2">
              <p className="mb-0">
                <strong>Raised:</strong> ${campaign.raised}
              </p>
              <p className="ms-auto mb-0">
                <strong>Goal:</strong> ${campaign.goal}
              </p>
            </div>
          </div>
          <div className="d-flex justify-content-between">
            <button onClick={(e) => { e.stopPropagation(); onEdit(campaign.id); }} className="custom-btn btn">Edit</button>
            <button onClick={(e) => { e.stopPropagation(); onDelete(campaign.id); }} className="custom-btn btn btn-danger">Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}
