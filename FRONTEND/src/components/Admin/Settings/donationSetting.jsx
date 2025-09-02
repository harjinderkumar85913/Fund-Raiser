import React, { useState } from 'react';

export default function DonationSettings() {
  const [paymentGateway, setPaymentGateway] = useState('Stripe');
  const [currency, setCurrency] = useState('USD');
  const [minDonation, setMinDonation] = useState(5);
  const [maxDonation, setMaxDonation] = useState(1000);

  const handleSave = () => {
    console.log('Donation Settings Saved:', { paymentGateway, currency, minDonation, maxDonation });
    alert('Donation settings saved successfully!');
  };

  return (
    <div className="container mt-5">
      <h2>Donation Settings</h2>
      <p>Configure payment gateway, currency, and donation limits.</p>

      <div className="mb-3">
        <label className="form-label">Payment Gateway</label>
        <select
          className="form-select"
          value={paymentGateway}
          onChange={(e) => setPaymentGateway(e.target.value)}
        >
          <option value="Stripe">Stripe</option>
          <option value="PayPal">PayPal</option>
          <option value="Razorpay">Razorpay</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Default Currency</label>
        <select
          className="form-select"
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
        >
          <option value="USD">USD - US Dollar</option>
          <option value="EUR">EUR - Euro</option>
          <option value="INR">INR - Indian Rupee</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Minimum Donation Amount</label>
        <input
          type="number"
          className="form-control"
          value={minDonation}
          onChange={(e) => setMinDonation(Number(e.target.value))}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Maximum Donation Amount</label>
        <input
          type="number"
          className="form-control"
          value={maxDonation}
          onChange={(e) => setMaxDonation(Number(e.target.value))}
        />
      </div>

      <button className="btn btn-primary" onClick={handleSave}>Save Settings</button>
    </div>
  );
}
