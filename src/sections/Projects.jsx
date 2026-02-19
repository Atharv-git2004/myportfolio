import React from "react";
import ProjectCard from "../components/ProjectCard";

const Projects = () => {
  const myProjects = [
    {
      title: "Eco-Marketplace",
      description:
        "A comprehensive E-commerce platform dedicated to sustainable and eco-friendly products. Features a multi-role architecture with distinct portals for Admin, Seller, and Customer. Includes secure JWT authentication and a unique sustainability badging system.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux", "JWT"],
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?auto=format&fit=crop&q=80&w=800", 
      liveLink: "#",
      repoLink: "#",
    },
    {
      title: "AI-Optimized Travel Planner",
      description:
        "An AI-powered travel booking platform that generates customized travel packages based on user budget and preferences. Implemented intelligent destination search to ensure cost-effective and fast travel planning.",
      techStack: ["React.js", "Node.js", "Bootstrap", "REST APIs", "AI Logic"],
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=800", 
      liveLink: "#",
      repoLink: "#",
    },
  ];

  return (
    <section id="projects" className="py-5" style={{ backgroundColor: "#0a0a0a" }}>
      <div className="container py-5">
      
        <div className="text-center mb-5">
          <h6 className="text-uppercase fw-bold mb-3" style={{ color: "#00d4ff", letterSpacing: "3px" }}>
            Portfolio
          </h6>
          <h2 className="display-6 fw-bold text-white">Featured Projects</h2>
          <p className="text-secondary mt-3 mx-auto" style={{ maxWidth: "600px" }}>
            A showcase of my recent work, focusing on full-stack development, secure authentication, and innovative user
            solutions.
          </p>
          <div
            className="mx-auto mt-3"
            style={{ width: "60px", height: "4px", backgroundColor: "#00d4ff", borderRadius: "2px" }}
          ></div>
        </div>

      
        <div className="row g-4 justify-content-center">
          {myProjects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              techStack={project.techStack}
              image={project.image}
              liveLink={project.liveLink}
              repoLink={project.repoLink}
            />
          ))}
        </div>

      
        <div className="text-center mt-5 pt-4">
          <p className="text-secondary mb-4">Want to see more of my code?</p>
          <a
            href="https://github.com/AtharvpAtharv-git2004"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-info rounded-pill px-4"
          >
            <i className="bi bi-github me-2"></i> Visit My GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
