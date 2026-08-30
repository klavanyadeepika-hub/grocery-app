import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import './MyProfile.css';

export default function MyProfile() {
  const { profile, saveAddress } = useApp();
  const [addressInput, setAddressInput] = useState(profile.address);
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    saveAddress(addressInput);
    setIsEditing(false);
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">👤</div>
          <h2>My Profile</h2>
        </div>

        <div className="profile-field">
          <label>Full Name</label>
          <div className="field-value">{profile.name}</div>
        </div>

        <div className="profile-field">
          <label>Phone Number</label>
          <div className="field-value">{profile.phone}</div>
        </div>

        <div className="profile-field">
          <label>Saved Address</label>
          {profile.address && !isEditing ? (
            <div className="address-display">
              <p>{profile.address}</p>
              <button
                className="edit-addr-link"
                onClick={() => setIsEditing(true)}
              >
                Edit Address
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="profile-addr-form">
              <textarea
                value={addressInput}
                onChange={(e) => setAddressInput(e.target.value)}
                placeholder="Enter your delivery address..."
                required
              />
              <button type="submit" className="save-btn">
                Save Address
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}