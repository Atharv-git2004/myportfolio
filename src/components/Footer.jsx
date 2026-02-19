import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-5" style={{ backgroundColor: "#0a0a0a", borderTop: "1px solid rgba(255, 255, 255, 0.05)" }}>
      <div className="container">
        <div className="row align-items-center">
         
          <div className="col-md-4 text-center text-md-start mb-4 mb-md-0">
            <h4 className="fw-bold text-white mb-2" style={{ letterSpacing: "1px" }}>
              ATHARV.P <span style={{ color: "#00d4ff" }}>.</span>
            </h4>
            <p className="text-secondary small">
              Building impactful web solutions with the MERN Stack. Focused on clean code and user-centric design.
            </p>
          </div>

        
          <div className="col-md-4 text-center mb-4 mb-md-0">
            <h6 className="text-uppercase text-white fw-bold mb-3" style={{ fontSize: "0.8rem", letterSpacing: "2px" }}>
              Get In Touch
            </h6>
            <div className="d-flex flex-column gap-2">
              <a
                href="mailto:atharvpaleri@gmail.com"
                className="text-secondary text-decoration-none transition-all"
                style={{ fontSize: "0.9rem" }}
              >
                atharvpaleri@gmail.com
              </a>
              <a href="tel:+919744918897" className="text-secondary text-decoration-none" style={{ fontSize: "0.9rem" }}>
                +91 9744918897
              </a>
            </div>
          </div>

     
          <div className="col-md-4 text-center text-md-end">
            <h6 className="text-uppercase text-white fw-bold mb-3" style={{ fontSize: "0.8rem", letterSpacing: "2px" }}>
              Follow Me
            </h6>
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              <a
                href="https://github.com/AtharvpAtharv-git2004"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-light btn-sm rounded-circle p-2"
              >
                <i className="bi bi-github"></i>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-light btn-sm rounded-circle p-2"
              >
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>
        </div>

        <hr className="my-4" style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }} />

       
        <div className="row">
          <div className="col-12 text-center">
            <p className="text-secondary mb-0" style={{ fontSize: "0.75rem" }}>
              &copy; {currentYear} Atharv P. All rights reserved. Designed for performance.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
