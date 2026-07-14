import "../styles/Journey.css";

function Journey() {
  const timeline = [
    {
      year: "2024",
      title: "Started BSc (Hons) in Information Technology",
      company: "Sri Lanka Institute of Information Technology (SLIIT)",
      icon: "🎓",
    },
    {
      year: "2024",
      title: "Smart Greenhouse System",
      company: "IoT Project",
      icon: "🌱",
    },
    {
      year: "2025",
      title: "Photography Website",
      company: "HTML • CSS • JavaScript",
      icon: "📷",
    },
    {
      year: "2025",
      title: "AI Waste Classification",
      company: "Machine Learning Project",
      icon: "♻️",
    },
    {
      year: "2025",
      title: "Pharmacy Management System",
      company: "Java • Spring Boot • MySQL",
      icon: "💊",
    },
    {
      year: "2026",
      title: "BookGo Smart Intercity Bus",
      company: "React Native • MongoDB",
      icon: "🚌",
    },
  ];

  return (
    <section className="journey" id="journey" data-aos="fade-up">
      <h2 className="section-title">My Journey</h2>

      <div className="timeline">
        {timeline.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-icon">{item.icon}</div>

            <div className="timeline-content">
              <span className="timeline-year">{item.year}</span>

              <h3>{item.title}</h3>

              <p>{item.company}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Journey;