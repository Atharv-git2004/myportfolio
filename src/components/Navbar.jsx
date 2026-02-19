import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navStyle = {
    transition: "all 0.3s ease-in-out",
    backgroundColor: scrolled ? "rgba(10, 10, 10, 0.9)" : "transparent",
    backdropFilter: scrolled ? "blur(10px)" : "none",
    borderBottom: scrolled ? "1px solid rgba(255, 255, 255, 0.1)" : "none",
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top navbar-dark p-3" style={navStyle}>
      <div className="container">
       
        <a className="navbar-brand fw-bold" href="#" style={{ letterSpacing: "2px", color: "#00d4ff" }}>
          ATHARV.P
        </a>

        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto text-center">
            <li className="nav-item mx-2">
              <a className="nav-link active" href="#home">
                Home
              </a>
            </li>
            <li className="nav-item mx-2">
              <a className="nav-link" href="#about">
                About
              </a>
            </li>
            <li className="nav-item mx-2">
              <a className="nav-link" href="#skills">
                Skills
              </a>
            </li>
            <li className="nav-item mx-2">
              <a className="nav-link" href="#projects">
                Projects
              </a>
            </li>
            <li className="nav-item mx-lg-4">
              
              <a
                className="btn btn-outline-info px-4 rounded-pill shadow-sm"
                href="mailto:atharvpaleri@gmail.com"
                style={{ transition: "0.3s" }}
              >
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
