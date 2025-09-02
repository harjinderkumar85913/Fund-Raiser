import React, { useState } from 'react';

export default function NotificationSettings() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [adminAlerts, setAdminAlerts] = useState({
    campaignCreated: true,
    donationReceived: true,
    reportSubmitted: false,
  });

  const handleToggleAlert = (type) => {
    setAdminAlerts((prev) => ({ ...prev, [type]: !prev[type] }));
  };

  const handleSave = () => {
    console.log('Notification Settings Saved:', { emailNotifications, smsNotifications, adminAlerts });
    alert('Notification settings saved successfully!');
  };

  return (
    <div className="container mt-5">
      <h2>Notification Settings</h2>
      <p>Manage notifications and announcements for users and admin.</p>

      <div className="mb-3 form-check">
        <input
          type="checkbox"
          className="form-check-input"
          checked={emailNotifications}
          onChange={() => setEmailNotifications(!emailNotifications)}
        />
        <label className="form-check-label">Enable Email Notifications</label>
      </div>

      <div className="mb-3 form-check">
        <input
          type="checkbox"
          className="form-check-input"
          checked={smsNotifications}
          onChange={() => setSmsNotifications(!smsNotifications)}
        />
        <label className="form-check-label">Enable SMS Notifications</label>
      </div>

      <h5>Admin Alerts</h5>
      <div className="mb-3">
        {Object.keys(adminAlerts).map((alert) => (
          <div key={alert} className="form-check">
            <input
              type="checkbox"
              className="form-check-input"
              checked={adminAlerts[alert]}
              onChange={() => handleToggleAlert(alert)}
            />
            <label className="form-check-label">
              {alert === 'campaignCreated' ? 'Notify on Campaign Creation' : 
               alert === 'donationReceived' ? 'Notify on Donation Received' : 
               'Notify on Report Submission'}
            </label>
          </div>
        ))}
      </div>

      <button className="btn btn-primary" onClick={handleSave}>Save Settings</button>
    </div>
  );
}
