import React, { useState } from 'react';

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Admin',
    email: 'admin@example.com',
    role: 'Administrator',
    contact: '123-456-7890'
  });

  const [editProfile, setEditProfile] = useState({ ...profile });

  const handleEditClick = () => setIsEditing(true);

  const handleChange = (e) => {
    setEditProfile({ ...editProfile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setProfile({ ...editProfile });
    setIsEditing(false);
  };

  return (
    <div className="container mt-5">
      <h2>Admin Profile</h2>
      <div className="card p-4 shadow-sm">
        {!isEditing ? (
          <>
            <p><strong>Name:</strong> {profile.name}</p>
            <p><strong>Email:</strong> {profile.email}</p>
            <p><strong>Role:</strong> {profile.role}</p>
            <p><strong>Contact:</strong> {profile.contact}</p>
            <button className="btn btn-primary" onClick={handleEditClick}>Edit Profile</button>
          </>
        ) : (
          <>
            <div className="mb-3">
              <label>Name</label>
              <input type="text" name="name" value={editProfile.name} onChange={handleChange} className="form-control" />
            </div>
            <div className="mb-3">
              <label>Email</label>
              <input type="email" name="email" value={editProfile.email} onChange={handleChange} className="form-control" />
            </div>
            <div className="mb-3">
              <label>Contact</label>
              <input type="text" name="contact" value={editProfile.contact} onChange={handleChange} className="form-control" />
            </div>
            <button className="btn btn-success me-2 mb-2" onClick={handleSave}>Save</button>
            <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
          </>
        )}
      </div>
    </div>
  );
}
