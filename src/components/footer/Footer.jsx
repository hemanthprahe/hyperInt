import React from "react";

const Footer = () => {
  return (
    <div 
    style={{backgroundColor:"#cbacac"}}
    >
    <footer className="container py-5"
    >
      <div className="row text-start">

        {/* About */}
        <div className="col-12 col-md-3 mb-4">
          <h5 className="fw-bold">About</h5>
          <ul className="list-unstyled mt-3">
            <li>How it Works</li>
            <li>Why Uplers</li>
            <li>Pricing</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Resources */}
        <div className="col-12 col-md-3 mb-4">
          <h5 className="fw-bold">Resources</h5>
          <ul className="list-unstyled mt-3">
            <li>Blog</li>
            <li>Success Stories</li>
            <li>AI in Recruitment</li>
            <li>Knowledge Base</li>
          </ul>
        </div>

        {/* For Talents */}
        <div className="col-12 col-md-3 mb-4">
          <h5 className="fw-bold">For Talents</h5>
          <ul className="list-unstyled mt-3">
            <li>Find a Job</li>
            <li>Knowledge Base</li>
            <li>FAQ</li>
          </ul>
        </div>
        {/* For Contact */}
        <div className="col-12 col-md-3 mb-4">
          <h5 className="fw-bold">Reach us</h5>
          <ul className="list-unstyled mt-3">
            <li>Join with us</li>
            <li>brand partners</li>
            <li>All Rights Reserved</li>
          </ul>
        </div>

      </div>
    </footer>
    </div>
  );
};

export default Footer;