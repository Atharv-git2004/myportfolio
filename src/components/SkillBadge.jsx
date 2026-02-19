import React from "react";

const SkillBadge = ({ name, iconClass }) => {
  return (
    <div className="col-lg-3 col-md-4 col-6 mb-4">
      <div
        className="d-flex align-items-center p-3 rounded-4 transition-all"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.03)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          cursor: "default",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(0, 212, 255, 0.08)";
          e.currentTarget.style.borderColor = "rgba(0, 212, 255, 0.4)";
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.boxShadow = "0 0 20px rgba(0, 212, 255, 0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.03)";
          e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        <div
          className="d-flex align-items-center justify-content-center rounded-circle me-3"
          style={{
            width: "40px",
            height: "40px",
            backgroundColor: "rgba(0, 212, 255, 0.1)",
            color: "#00d4ff",
          }}
        >
          <i className={`${iconClass} fs-5`}></i>
        </div>

       
        <span className="fw-semibold text-white-50" style={{ fontSize: "0.9rem", letterSpacing: "0.5px" }}>
          {name}
        </span>
      </div>
    </div>
  );
};

export default SkillBadge;
