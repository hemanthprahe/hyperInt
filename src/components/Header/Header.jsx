import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false); // 👈 mobile toggle

  return (
    <div className="header-container">

      <div className="review-header">

        {/* LEFT LOGO */}
        <div className="logo-section">
          <img src="/src/assets/imgs/hyper1.png" className="mascot-img" />
          <h1>HyperInt</h1>
        </div>

        {/* HAMBURGER (MOBILE ONLY) */}
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

        {/* NAV BUTTONS */}
        <div className={`review-filters ${menuOpen ? "show-menu" : ""}`}>

          <button
            className={location.pathname === "/" ? "nav-btn active" : "nav-btn"}
            onClick={() => { navigate("/"); setMenuOpen(false); }}
          >
            Home
          </button>

          <button
            className={location.pathname === "/about" ? "nav-btn active" : "nav-btn"}
            onClick={() => { navigate("/about"); setMenuOpen(false); }}
          >
            About
          </button>

          <button
            className={location.pathname === "/contact" ? "nav-btn active" : "nav-btn"}
            onClick={() => { navigate("/contact"); setMenuOpen(false); }}
          >
            Contact
          </button>

          <button
            className={location.pathname === "/jobs" ? "nav-btn active" : "nav-btn"}
            onClick={() => { navigate("/jobs"); setMenuOpen(false); }}
          >
            Jobs
          </button>

          <button
            className={location.pathname === "/courses" ? "nav-btn active" : "nav-btn"}
            onClick={() => { navigate("/courses"); setMenuOpen(false); }}
          >
            Courses
          </button>

        </div>

        {/* RIGHT ICON */}
        <img
          className="whatsapp-icon"
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          width="50"
        />

      </div>
    </div>
  );
};

export default Header;