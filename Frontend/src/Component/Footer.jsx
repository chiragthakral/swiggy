import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <>
      {/* Main Footer */}
      <footer className="footer">
        <div className="footer-container">
          {/* Logo Section */}
          <div className="footer-logo">
            <div className="logo-row">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png"
                alt="Swiggy"
              />
              <span>Swiggy</span>
            </div>
            <p>© 2025 Swiggy Limited</p>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h4>Company</h4>
            <p>About Us</p>
            <p>Swiggy Corporate</p>
            <p>Careers</p>
            <p>Team</p>
            <p>Swiggy One</p>
            <p>Swiggy Instamart</p>
            <p>Swiggy Dineout</p>
            <p>Minis</p>
            <p>Pyng</p>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact us</h4>
            <p>Help & Support</p>
            <p>Partner With Us</p>
            <p>Ride With Us</p>

            <h4 className="mt">Legal</h4>
            <p>Terms & Conditions</p>
            <p>Cookie Policy</p>
            <p>Privacy Policy</p>
          </div>

          {/* Available */}
          <div className="footer-col">
            <h4>Available in:</h4>
            <p>Bangalore</p>
            <p>Gurgaon</p>
            <p>Hyderabad</p>
            <p>Delhi</p>
            <p>Mumbai</p>
            <p>Pune</p>

            <select className="city-select">
              <option>685 cities</option>
            </select>
          </div>

          {/* Social */}
          <div className="footer-col">
            <h4>Life at Swiggy</h4>
            <p>Explore With Swiggy</p>
            <p>Swiggy News</p>
            <p>Snackables</p>

            <h4 className="mt">Social Links</h4>
            <div className="social-icons">
              <span>in</span>
              <span>📷</span>
              <span>f</span>
              <span>Ⓟ</span>
              <span>🐦</span>
            </div>
          </div>
        </div>
      </footer>

      {/* App Download Strip */}
      <div className="app-strip">
        <p>For better experience, download the Swiggy app now</p>
        <div className="store-buttons">
          <img
            src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
            alt="App Store"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
            alt="Google Play"
          />
        </div>
      </div>
    </>
  );
}

export default Footer;
