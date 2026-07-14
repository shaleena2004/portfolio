import "../styles/Education.css";

function Education() {
  return (
    <section className="education" id="education" data-aos="fade-up">

      <h2 className="section-title">Education</h2>

      <div className="education-container">

        <div className="education-card">
          <h3>🎓 Sri Lanka Institute of Information Technology (SLIIT)</h3>

          <h4>Bachelor's Degree</h4>

          <p>
            BSc (Hons) in Information Technology
          </p>

          <span>2024 - Expected Graduation 2028</span>
        </div>

        <div className="education-card">
          <h3>🏫 Christ King National College, Kochchikade</h3>

          <h4>G.C.E. Advanced Level</h4>

          <p>Technology Stream</p>

          <span>Completed - 2023</span>
        </div>

        <div className="education-card">
          <h3>🏫 St. Peter's College, Negombo</h3>

          <h4>G.C.E. Ordinary Level</h4>

          <p>Secondary Education</p>

          <span>Completed - 2020</span>
        </div>

      </div>

    </section>
  );
}

export default Education;