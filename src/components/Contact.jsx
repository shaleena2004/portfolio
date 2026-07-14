import "../styles/Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact" data-aos="fade-up">

      <h2 className="section-title">Let's Work Together</h2>

      <p className="contact-description">
        I'm currently a Software Engineering Undergraduate at SLIIT,
        actively looking for internship opportunities and exciting
        software development projects. Feel free to contact me!
      </p>

      <div className="contact-container">

        <div className="contact-card">
          <h3>📧 Email</h3>
          <a href="mailto:shaleenasamadhushi7@gmail.com">
            shaleenasamadhushi7@gmail.com
          </a>
        </div>

        <div className="contact-card">
          <h3>📱 Phone</h3>
          <a href="tel:+94728289118">
            +94 72 828 9118
          </a>
        </div>

        <div className="contact-card">
          <h3>🐙 GitHub</h3>
          <a
            href="https://github.com/shaleena2004"
            target="_blank"
            rel="noreferrer"
          >
            github.com/shaleena2004
          </a>
        </div>

        <div className="contact-card">
          <h3>💼 LinkedIn</h3>
          <a
            href="https://www.linkedin.com/in/shaleena-samadhushi-b73272402"
            target="_blank"
            rel="noreferrer"
          >
            linkedin.com/in/shaleena-samadhushi
          </a>
        </div>

        <div className="contact-card">
          <h3>📍 Location</h3>
          <p>Negombo, Sri Lanka</p>
        </div>

        <div className="contact-card">
          <h3>📄 Resume</h3>
          <a href="/Shaleena_Samadhushi_CV.pdf" download>
            Download My CV
          </a>
        </div>

      </div>

    </section>
  );
}

export default Contact;