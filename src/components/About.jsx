import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about" data-aos="fade-up">

      <h2 className="section-title">About Me</h2>

      <div className="about-container">

        <div className="about-card">

          <h3>👩‍💻 Software Engineering Undergraduate</h3>

          <p>
            I am a Software Engineering undergraduate at SLIIT with a strong
            passion for Full Stack Development. I enjoy building modern web
            applications and continuously improving my programming skills
            through personal projects and learning new technologies.
          </p>

          <p>
            I specialize in Java, Spring Boot, React, MySQL, HTML, CSS,
            JavaScript, Git and GitHub. I love solving real-world problems
            and creating user-friendly applications.
          </p>

          <div className="about-info">

            <div>
              <strong>🎓 University</strong>
              <p>SLIIT</p>
            </div>

            <div>
              <strong>📍 Location</strong>
              <p>Negombo, Sri Lanka</p>
            </div>

            <div>
              <strong>💼 Interested In</strong>
              <p>Full Stack Development</p>
            </div>

            <div>
              <strong>🌱 Currently Learning</strong>
              <p>Spring Boot & React</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;