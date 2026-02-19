import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

// Bootstrap CSS and Icons
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./index.css";

function App() {
  return (
    <div className="App" style={{ backgroundColor: "#0a0a0a" }}>
      {/* Navigation Bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        {/* Intro & Summary Section */}
        <section id="home">
          <Hero />
        </section>

        {/* Professional Bio & Internship Section */}
        <section id="about">
          <About />
        </section>

        {/* Technical Expertise Grid */}
        <section id="skills">
          <Skills />
        </section>

        {/* Featured Projects: Eco-Marketplace & AI Travel Planner */}
        <section id="projects">
          <Projects />
        </section>

        {/* Contact & Inquiry Section */}
        <section id="contact">
          <Contact />
        </section>
      </main>

      {/* Footer with Social Links */}
      <Footer />
    </div>
  );
}

export default App;
