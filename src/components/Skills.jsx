import "../styles/Skills.css";

function Skills() {
  return (
    <section className="skills" id="skills" data-aos="fade-up">

      <h2 className="section-title">My Skills</h2>

      <div className="skills-container">

        <div className="skill-category">
          <h3>💻 Frontend</h3>

          <div className="skill-list">
            <span>HTML5</span>
            <span>CSS3</span>
            <span>JavaScript</span>
            <span>React</span>
          </div>
        </div>

        <div className="skill-category">
          <h3>⚙️ Backend</h3>

          <div className="skill-list">
            <span>Java</span>
            <span>Spring Boot</span>
            <span>Node.js</span>
            <span>Express.js</span>
          </div>
        </div>

        <div className="skill-category">
          <h3>🗄️ Database</h3>

          <div className="skill-list">
            <span>MySQL</span>
            <span>MongoDB</span>
            <span>Firebase</span>
          </div>
        </div>

        <div className="skill-category">
          <h3>🛠️ Tools</h3>

          <div className="skill-list">
            <span>Git</span>
            <span>GitHub</span>
            <span>VS Code</span>
            <span>Postman</span>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Skills;