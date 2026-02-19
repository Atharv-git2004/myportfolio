import React, { useState } from "react";

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Render-ൽ നിന്നുള്ള നിന്റെ പുതിയ ബാക്കെൻഡ് URL
    const BACKEND_URL = "https://myportfolio-backend-hbx3.onrender.com/api/contact";

    const formData = {
      name: e.target.elements[0].value, // കൂടുതൽ വ്യക്തതയ്ക്കായി elements ഉപയോഗിച്ചു
      email: e.target.elements[1].value,
      message: e.target.elements[2].value,
    };

    try {
      const response = await fetch(BACKEND_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        alert("✅ Success: Message Sent and Saved!");
        e.target.reset();
      } else {
        alert(`❌ Error: ${result.error || result.message || "Something went wrong"}`);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      // മെസേജ് കൂടുതൽ കൃത്യമാക്കി
      alert("❌ Connection Failed: The server might be 'asleep'. Please wait 30 seconds and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-5" style={{ backgroundColor: "#0a0a0a" }}>
      <div className="container py-5">
        <div className="text-center mb-5">
          <h6 className="text-uppercase fw-bold mb-3" style={{ color: "#00d4ff", letterSpacing: "3px" }}>
            Connect
          </h6>
          <h2 className="display-6 fw-bold text-white">Let's Work Together</h2>
          <div
            className="mx-auto mt-3"
            style={{ width: "60px", height: "4px", backgroundColor: "#00d4ff", borderRadius: "2px" }}
          ></div>
        </div>

        <div className="row g-5 justify-content-center">
          <div className="col-lg-5">
            <div
              className="p-4 rounded-4 h-100"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.03)", border: "1px solid rgba(255, 255, 255, 0.05)" }}
            >
              <h4 className="text-white fw-bold mb-4">Contact Details</h4>
              <div className="d-flex align-items-center mb-4">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{ width: "50px", height: "50px", backgroundColor: "rgba(0, 212, 255, 0.1)", color: "#00d4ff" }}
                >
                  <i className="bi bi-envelope-fill fs-5"></i>
                </div>
                <div>
                  <p className="text-secondary mb-0 small">Email Me</p>
                  <a href="mailto:atharvpaleri@gmail.com" className="text-white text-decoration-none fw-semibold">
                    atharvpaleri@gmail.com
                  </a>
                </div>
              </div>

              <div className="d-flex align-items-center mb-4">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{ width: "50px", height: "50px", backgroundColor: "rgba(0, 212, 255, 0.1)", color: "#00d4ff" }}
                >
                  <i className="bi bi-telephone-fill fs-5"></i>
                </div>
                <div>
                  <p className="text-secondary mb-0 small">Call Me</p>
                  <a href="tel:+919744918897" className="text-white text-decoration-none fw-semibold">
                    +91 9744918897
                  </a>
                </div>
              </div>

              <div className="d-flex align-items-center">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{ width: "50px", height: "50px", backgroundColor: "rgba(0, 212, 255, 0.1)", color: "#00d4ff" }}
                >
                  <i className="bi bi-geo-alt-fill fs-5"></i>
                </div>
                <div>
                  <p className="text-secondary mb-0 small">Location</p>
                  <p className="text-white mb-0 fw-semibold">Kerala, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <form
              onSubmit={handleSubmit}
              className="p-4 rounded-4"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.03)", border: "1px solid rgba(255, 255, 255, 0.05)" }}
            >
              <div className="mb-3">
                <label className="form-label text-secondary small">Your Name</label>
                <input
                  required
                  type="text"
                  className="form-control bg-transparent text-white border-secondary border-opacity-25 shadow-none"
                  placeholder="Enter your name"
                />
              </div>
              <div className="mb-3">
                <label className="form-label text-secondary small">Email Address</label>
                <input
                  required
                  type="email"
                  className="form-control bg-transparent text-white border-secondary border-opacity-25 shadow-none"
                  placeholder="name@example.com"
                />
              </div>
              <div className="mb-4">
                <label className="form-label text-secondary small">Message</label>
                <textarea
                  required
                  className="form-control bg-transparent text-white border-secondary border-opacity-25 shadow-none"
                  rows="4"
                  placeholder="How can I help you?"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn btn-info w-100 rounded-pill fw-bold py-2 shadow-sm"
                style={{ backgroundColor: "#00d4ff", border: "none", color: "#000" }}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
