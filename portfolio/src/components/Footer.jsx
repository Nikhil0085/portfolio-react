import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
     
        <div className="footer-left">
          <h2>Nikhil Sharma</h2>
          <p>Building modern web experiences using React.</p>
        </div>

       
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Projects</a>
        </div>

    
        <div className="footer-social">
          <h3>Connect</h3>

          <a
            href="https://www.linkedin.com/in/YOUR-LINKEDIN-ID"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/YOUR-GITHUB-ID"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a href="tel:+919876543210">Call Me</a>
        </div>
      </div>

     
      <div className="footer-bottom">
        <p>© 2026 Nikhil Sharma. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
