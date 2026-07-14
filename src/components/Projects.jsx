import "../styles/Projects.css";

import pharmacy from "../assets/projects/pharmacy.png";
import bookgo from "../assets/projects/bookgo.png";
import photography from "../assets/projects/photography.png";

function Projects() {
  return (
    <section
      className="projects"
      id="projects"
      data-aos="fade-up"
    >
      <h2 className="section-title">My Projects</h2>

      <div className="project-grid">

        {/* Pharmacy */}
        <div className="project-card" data-aos="zoom-in">
          <img src={pharmacy} alt="Pharmacy Management System" />

          <h3>Pharmacy Management System</h3>

          <div className="project-status">
            <span className="status completed">
              ✅ Completed
            </span>

            <span className="status individual">
              👤 Individual Project
            </span>
          </div>

          <p>
            Full Stack Pharmacy Management System developed using Java,
            Spring Boot, MySQL, HTML, CSS and JavaScript.
            Features include user authentication, medicine management,
            inventory management and complete CRUD operations.
          </p>

          <div className="tech">
            <span>Java</span>
            <span>Spring Boot</span>
            <span>MySQL</span>
            <span>REST API</span>
          </div>

          <p className="project-year">
            📅 2025
          </p>

          <div className="project-buttons">
            <a
              href="https://github.com/shaleena2004/PharmacyCare_System"
              target="_blank"
              rel="noreferrer"
            >
              <button>💻 GitHub</button>
            </a>

            <button disabled>
              🌐 Live Demo
            </button>
          </div>
        </div>

        {/* BookGo */}
        <div className="project-card" data-aos="zoom-in" data-aos-delay="200">
          <img src={bookgo} alt="BookGo Smart Intercity Bus" />

          <h3>BookGo Smart Intercity Bus</h3>

          <div className="project-status">
            <span className="status completed">
              ✅ Completed
            </span>

            <span className="status group">
              👥 Group Project
            </span>
          </div>

          <p>
            Smart intercity bus booking mobile application developed
            using React Native, Express.js, Node.js and MongoDB.
            My contribution focused on the User Management and Fleet
            Maintenance modules.
          </p>

          <div className="tech">
            <span>React Native</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>MongoDB</span>
          </div>

          <p className="project-year">
            📅 2026
          </p>

          <div className="project-buttons">
            <a
              href="https://github.com/shaleena2004/Smart-InterCity-Bus-System"
              target="_blank"
              rel="noreferrer"
            >
              <button>💻 GitHub</button>
            </a>

            <button disabled>
              🌐 Live Demo
            </button>
          </div>
        </div>

        {/* Photography */}
        <div className="project-card" data-aos="zoom-in" data-aos-delay="400">
          <img src={photography} alt="Photography Website" />

          <h3>Photography Website</h3>

          <div className="project-status">
            <span className="status completed">
              ✅ Completed
            </span>

            <span className="status group">
              👥 Group Project
            </span>
          </div>

          <p>
            Responsive photography and drone services website
            developed using HTML, CSS and JavaScript.
            My contribution focused on the User Management module.
          </p>

          <div className="tech">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
          </div>

          <p className="project-year">
            📅 2025
          </p>

          <div className="project-buttons">
            <a
              href="https://github.com/IT24102053/VideoAndPhotographyWebApp"
              target="_blank"
              rel="noreferrer"
            >
              <button>💻 GitHub</button>
            </a>

            <button disabled>
              🌐 Live Demo
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Projects;