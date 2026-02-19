import React from "react";
import SkillBadge from "../components/SkillBadge";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Technologies",
      skills: [
        { name: "React.js", icon: "bi bi-react" },
        { name: "JavaScript", icon: "bi bi-patch-check" },
        { name: "HTML5/CSS3", icon: "bi bi-code-slash" },
        { name: "Bootstrap", icon: "bi bi-bootstrap" },
        { name: "Tailwind CSS", icon: "bi bi-palette" },
      ],
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Node.js", icon: "bi bi-server" },
        { name: "Express.js", icon: "bi bi-lightning" },
        { name: "REST APIs", icon: "bi bi-cloud-arrow-down" },
        { name: "MongoDB", icon: "bi bi-database" },
      ],
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git & GitHub", icon: "bi bi-git" },
        { name: "VS Code", icon: "bi bi-terminal" },
        { name: "Redux", icon: "bi bi-layers" },
        { name: "JWT", icon: "bi bi-shield-lock" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-5" style={{ backgroundColor: "#0a0a0a" }}>
      <div className="container py-5">
        <div className="text-center mb-5">
          <h6 className="text-uppercase fw-bold mb-3" style={{ color: "#00d4ff", letterSpacing: "3px" }}>
            Expertise
          </h6>
          <h2 className="display-6 fw-bold text-white">Technical Skillset</h2>
          <div
            className="mx-auto mt-3"
            style={{ width: "60px", height: "4px", backgroundColor: "#00d4ff", borderRadius: "2px" }}
          ></div>
        </div>

        {skillCategories.map((category, idx) => (
          <div key={idx} className="mb-5">
            <h5 className="text-secondary mb-4 ps-2 border-start border-info border-3">{category.title}</h5>
            <div className="row">
              {category.skills.map((skill, index) => (
                <SkillBadge key={index} name={skill.name} iconClass={skill.icon} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
