import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="d-flex align-items-center justify-content-center vh-100"
      style={{
        backgroundColor: "#0a0a0a",
        paddingTop: "80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
   
      <div
        style={{
          position: "absolute",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(0, 212, 255, 0.15) 0%, transparent 70%)",
          top: "20%",
          left: "10%",
          zIndex: 0,
        }}
      ></div>

      <div className="container text-center position-relative" style={{ zIndex: 1 }}>
        <div className="row justify-content-center">
          <div className="col-lg-9">
      
            <span
              className="text-uppercase fw-bold mb-3 d-block"
              style={{ color: "#00d4ff", letterSpacing: "4px", fontSize: "0.9rem" }}
            >
              Available for Work
            </span>

          
            <h1 className="display-2 fw-bold text-white mb-4" style={{ letterSpacing: "-1px" }}>
              Hi, I'm <span style={{ color: "#00d4ff" }}>Atharv P</span>
            </h1>

            <h2 className="h3 text-secondary mb-4 fw-light">
              Motivated <span className="text-white fw-normal">MERN Stack Developer</span>
            </h2>

            <p
              className="lead text-secondary mb-5 mx-auto"
              style={{ maxWidth: "700px", fontSize: "1.1rem", lineHeight: "1.8" }}
            >
              Practical experience in building end-to-end web applications. I specialize in creating clean, responsive, and
              user-friendly interfaces with efficient backend APIs.
            </p>

           
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <a
                href="#projects"
                className="btn btn-info btn-lg px-5 rounded-pill fw-bold shadow-lg"
                style={{
                  transition: "0.3s",
                  backgroundColor: "#00d4ff",
                  border: "none",
                  color: "#000",
                }}
              >
                View My Work
              </a>
              <a
                href="mailto:atharvpaleri@gmail.com"
                className="btn btn-outline-light btn-lg px-5 rounded-pill fw-bold"
                style={{ transition: "0.3s" }}
              >
                Contact Me
              </a>
            </div>

            <div className="mt-5 pt-4 animate-bounce">
              <div
                className="mx-auto"
                style={{
                  width: "25px",
                  height: "45px",
                  border: "2px solid rgba(255,255,255,0.2)",
                  borderRadius: "15px",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: "4px",
                    height: "8px",
                    backgroundColor: "#00d4ff",
                    borderRadius: "2px",
                    position: "absolute",
                    top: "8px",
                    left: "50%",
                    transform: "translateX(-50%)",
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
