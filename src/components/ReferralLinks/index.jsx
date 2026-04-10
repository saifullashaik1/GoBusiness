// components/ReferralLinks.jsx
import './index.css'
const ReferralLinks = () => {
  return (
    <div className="referral-wrapper">

      {/* Referral Link */}
      <div className="ref-card">
        <p className="ref-title">Your Referral Link</p>

        <div className="ref-input-box">
          <input
            className="ref-input"
            value="https://referral.link/abc123"
            readOnly
          />
          <button className="copy-btn">Copy</button>
        </div>
      </div>

      {/* Referral Code */}
      <div className="ref-card">
        <p className="ref-title">Your Referral Code</p>

        <div className="ref-input-box">
          <input
            className="ref-input"
            value="ABC123"
            readOnly
          />
          <button className="copy-btn">Copy</button>
        </div>
      </div>

    </div>
  );
};


export default ReferralLinks;