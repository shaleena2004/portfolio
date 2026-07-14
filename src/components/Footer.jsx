import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer" data-aos="fade-up">

      <div className="footer-content">

        <h2>Shaleena Samadhushi</h2>

        <p>
          Software Engineering Undergraduate | Full Stack Developer
        </p>

        <div className="footer-links">

          <a
            href="mailto:shaleenasamadhushi7@gmail.com"
          >
            📧 Email
          </a>

          <a
            href="https://github.com/shaleena2004"
            target="_blank"
            rel="noreferrer"
          >
            💻 GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/shaleena-samadhushi-b73272402"
            target="_blank"
            rel="noreferrer"
          >
            💼 LinkedIn
          </a>

        </div>

        <hr />

        <p className="copyright">
          © 2026 Shaleena Samadhushi
        </p>

        <p className="copyright">
          Built with React & Vite
        </p>

      </div>

    </footer>
  );
}

export default Footer;