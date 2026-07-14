import "../styles/Hero.css";
import profile from "../assets/profile.jpg";

function Hero({ name, role, university }) {
  return (
    <section
      className="hero"
      id="home"
      data-aos="fade-up"
    >
      <div
        className="hero-content"
        data-aos="fade-right"
      >
        <p className="hello">👋 Hello, I'm</p>

        <h1>{name}</h1>

        <h2>{role}</h2>

        <p className="university">
          {university} | Full Stack Developer
        </p>

        <p className="description">
          Passionate about building modern web applications using Java,
          Spring Boot, React, MySQL, and REST APIs. I enjoy solving
          real-world problems and continuously learning new technologies.
        </p>

        <div
          className="hero-buttons"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <a href="/Shaleena_Samadhushi_CV.pdf" download>
            <button>📄 Download Resume</button>
          </a>

          <a
            href="https://github.com/shaleena2004"
            target="_blank"
            rel="noreferrer"
          >
            <button>💻 GitHub</button>
          </a>

          <a
            href="https://www.linkedin.com/in/shaleena-samadhushi-b73272402/"
            target="_blank"
            rel="noreferrer"
          >
            <button>🔗 LinkedIn</button>
          </a>
        </div>
      </div>

      <div
        className="hero-image"
        data-aos="zoom-in"
        data-aos-delay="500"
      >
        <img src={profile} alt="Shaleena" />
      </div>
    </section>
  );
}

export default Hero;