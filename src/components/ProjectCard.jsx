import React from "react";

const ProjectCard = ({ title, description, techStack, image, liveLink, repoLink }) => {
  return (
    <div className="col-lg-6 col-md-12 mb-4">
      <div
        className="card h-100 border-0 shadow-lg"
        style={{
          backgroundColor: "#161616",
          borderRadius: "20px",
          overflow: "hidden",
          transition: "transform 0.3s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-10px)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
      >
        
        <div className="position-relative" style={{ height: "220px", overflow: "hidden" }}>
          <img
            src={image || "https://via.placeholder.com/600x400"}
            className="card-img-top w-100 h-100"
            alt={title}
            style={{ objectFit: "cover", opacity: "0.7" }}
          />
          <div
            className="position-absolute bottom-0 start-0 p-3 w-100"
            style={{ background: "linear-gradient(to top, #161616, transparent)" }}
          >
            <div className="d-flex flex-wrap gap-2">
              {techStack.map((tech, index) => (
                <span
                  key={index}
                  className="badge rounded-pill"
                  style={{
                    backgroundColor: "rgba(0, 212, 255, 0.1)",
                    color: "#00d4ff",
                    border: "1px solid rgba(0, 212, 255, 0.3)",
                    fontSize: "0.7rem",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

       
        <div className="card-body p-4 d-flex flex-column">
          <h4 className="card-title fw-bold text-white mb-3">{title}</h4>
          <p className="card-text text-secondary mb-4" style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
            {description}
          </p>

          <div className="mt-auto d-flex gap-3">
            <a
              href={liveLink}
              className="btn btn-info rounded-pill px-4 fw-bold"
              style={{ fontSize: "0.85rem" }}
              target="_blank"
              rel="noreferrer"
            >
              Live Demo
            </a>
            <a
              href={repoLink}
              className="btn btn-outline-light rounded-pill px-4 fw-bold"
              style={{ fontSize: "0.85rem" }}
              target="_blank"
              rel="noreferrer"
            >
              Source Code
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
