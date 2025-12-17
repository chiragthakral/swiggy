import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Left - Logo */}
      <div className="navbar-left">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png"
          alt="Swiggy"
          className="logo"
        />
      </div>

      {/* Center - Links */}
      <div className="navbar-center">
        <Link to="/SwiggyCorporate">Swiggy Corporate</Link>
        <Link to="/PartnerWithus">Partner with us</Link>
      </div>

      {/* Right - Buttons */}
      <div className="navbar-right">
        <Link to="/GettheApp" className="app-btn">
          Get the App ↗
        </Link>
        <Link to="/Signin" className="signin-btn">
          Sign in
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
