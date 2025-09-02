import React, { useState } from 'react';

export default function GeneralSettings() {
  const [formData, setFormData] = useState({
    platformName: '',
    platformDescription: '',
    contactEmail: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Updated Settings:', formData);
    alert('Settings Saved!');
  };

  const handleCancel = () => {
    setFormData({
      platformName: '',
      platformDescription: '',
      contactEmail: '',
    });
  };

  return (
    <div className="container mt-5">
      <h2>General Settings</h2>
      <p>Manage platform name, description, and contact details.</p>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Platform Name</label>
          <input
            type="text"
            className="form-control"
            name="platformName"
            value={formData.platformName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Platform Description</label>
          <textarea
            className="form-control"
            name="platformDescription"
            value={formData.platformDescription}
            onChange={handleChange}
            rows="3"
            required
          ></textarea>
        </div>
        <div className="mb-3">
          <label className="form-label">Contact Email</label>
          <input
            type="email"
            className="form-control"
            name="contactEmail"
            value={formData.contactEmail}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary me-2">Save</button>
        <button type="button" className="btn btn-secondary" onClick={handleCancel}>Cancel</button>
      </form>
    </div>
  );
}
