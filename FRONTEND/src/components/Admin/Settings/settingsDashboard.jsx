import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function SettingsDashboard() {
  const navigate = useNavigate();

  const settingsSections = [
    { title: 'General Settings', description: 'Manage platform name, description, and contact details.', path: '/admin/settings/general' },
    { title: 'User Management', description: 'Control user roles, permissions, and account policies.', path: '/admin/settings/users' },
    { title: 'Campaign Management', description: 'Configure campaign approval settings and duration.', path: '/admin/settings/campaigns' },
    { title: 'Donation Settings', description: 'Set payment gateways, default currency, and donation limits.', path: '/admin/settings/donations' },
    { title: 'Notification Settings', description: 'Manage notifications and announcements.', path: '/admin/settings/notifications' }
  ];

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Admin Settings</h2>
      <div className="row">
        {settingsSections.map((section, index) => (
          <div className="col-md-6 mb-4" key={index}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{section.title}</h5>
                <p className="card-text">{section.description}</p>
                <button className="btn btn-primary" onClick={() => navigate(section.path)}>Manage</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
