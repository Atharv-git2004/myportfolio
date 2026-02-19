import React from "react";

const About = () => {
  return (
    <section id="about" className="py-5" style={{ backgroundColor: "#0a0a0a", color: "#fff" }}>
      <div className="container py-5">
        <div className="row g-5">
          <div className="col-lg-6">
            <h6 className="text-uppercase fw-bold mb-3" style={{ color: "#00d4ff", letterSpacing: "2px" }}>
              My Journey
            </h6>
            <h2 className="display-5 fw-bold mb-4">About Me</h2>
            <p className="text-secondary mb-4" style={{ lineHeight: "1.8" }}>
              I am a motivated MERN Stack Developer with practical experience in building end-to-end web applications using
              modern technologies[cite: 6]. I am known for creating clean, responsive, and user-friendly interfaces along
              with efficient backend APIs[cite: 8].
            </p>
            <p className="text-secondary mb-5">
              Currently, I am strengthening my full-stack skills through real-world projects and continuous learning, always
              eager to contribute to forward-thinking development teams[cite: 9, 10].
            </p>

            <div
              className="p-4 rounded-4"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.03)", borderLeft: "4px solid #00d4ff" }}
            >
              <h5 className="fw-bold mb-1">Bachelor of Computer Applications</h5>
              <p className="text-info mb-2">University of Calicut | 2022 - 2025</p>
              <p className="text-secondary small mb-0">
                Focused on computer science fundamentals and modern web development practices.
              </p>
            </div>
          </div>

          <div className="col-lg-6">
            <h6 className="text-uppercase fw-bold mb-3" style={{ color: "#00d4ff", letterSpacing: "2px" }}>
              Experience
            </h6>
            <div className="position-relative ps-4 border-start border-secondary border-opacity-25">
              <div className="mb-5 position-relative">
                <div
                  className="position-absolute"
                  style={{
                    width: "12px",
                    height: "12px",
                    backgroundColor: "#00d4ff",
                    borderRadius: "50%",
                    left: "-31px",
                    top: "8px",
                  }}
                ></div>
                <h4 className="fw-bold mb-1">MERN Stack Intern</h4>
                <p className="text-info mb-3">Luminar Technolab</p>
                <ul className="text-secondary list-unstyled">
                  <li className="mb-2">
                    <i className="bi bi-check2-circle text-info me-2"></i>
                    Hands-on training in MongoDB, Express.js, React.js, and Node.js[cite: 19].
                  </li>
                  <li className="mb-2">
                    <i className="bi bi-check2-circle text-info me-2"></i>
                    Building responsive front-end interfaces using HTML, CSS, JavaScript, and Bootstrap[cite: 20].
                  </li>
                  <li className="mb-2">
                    <i className="bi bi-check2-circle text-info me-2"></i>
                    Developing REST APIs and performing CRUD operations[cite: 21].
                  </li>
                  <li className="mb-2">
                    <i className="bi bi-check2-circle text-info me-2"></i>
                    Gained experience with Git, GitHub, and Agile development workflows[cite: 24].
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
