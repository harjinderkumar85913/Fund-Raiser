import React, { useState } from 'react';

export default function CampaignSettings() {
  const [approvalRequired, setApprovalRequired] = useState(true);
  const [defaultDuration, setDefaultDuration] = useState(30);
  const [maxCampaigns, setMaxCampaigns] = useState(5);

  const handleSave = () => {
    console.log('Settings Saved:', { approvalRequired, defaultDuration, maxCampaigns });
    alert('Campaign settings saved successfully!');
  };

  return (
    <div className="container mt-5">
      <h2>Campaign Management Settings</h2>
      <p>Configure campaign approval settings and other preferences.</p>

      <div className="mb-3">
        <label className="form-label">Require Admin Approval for Campaigns</label>
        <select
          className="form-select"
          value={approvalRequired ? 'true' : 'false'}
          onChange={(e) => setApprovalRequired(e.target.value === 'true')}
        >
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Default Campaign Duration (Days)</label>
        <input
          type="number"
          className="form-control"
          value={defaultDuration}
          onChange={(e) => setDefaultDuration(Number(e.target.value))}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Max Campaigns per Organizer</label>
        <input
          type="number"
          className="form-control"
          value={maxCampaigns}
          onChange={(e) => setMaxCampaigns(Number(e.target.value))}
        />
      </div>

      <button className="btn btn-primary" onClick={handleSave}>Save Settings</button>
    </div>
  );
}
