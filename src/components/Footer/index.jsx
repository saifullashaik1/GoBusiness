import "./index.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left */}
        <div className="footer-left">
          <h2 className="footer-logo">GO BUSINESS</h2>
          <p className="footer-desc">
            Build your business with powerful tools and smart referrals.
          </p>
        </div>

        {/* Middle */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Courses</a>
          <a href="#">Contact</a>
        </div>

        {/* Right */}
        <div className="footer-right">
          <h4>Contact</h4>
          <p>Email: support@gobusiness.com</p>
          <p>Phone: +91 9876543210</p>

          <div className="socials">
            <span>🌐</span>
            <span>📘</span>
            <span>🐦</span>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        © 2026 GO BUSINESS. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;