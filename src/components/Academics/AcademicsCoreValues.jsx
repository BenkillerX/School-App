import './AcademicsCoreValues.css'

const AcademicsCoreValues = () => {
  return (
    <section className="academics-core-values">

      <h2 className="academics-cv-title">Academic Core Values</h2>
      <p className="academics-cv-subtext">
        The principles that drive our academic excellence and student success.
      </p>

      <div className="academics-cv-container">

        <div className="academics-cv-card">
          <h3>✔ Excellence</h3>
          <p>We pursue the highest academic standards and continuous improvement.</p>
        </div>

        <div className="academics-cv-card">
          <h3>✔ Critical Thinking</h3>
          <p>We develop analytical skills and problem-solving abilities.</p>
        </div>

        <div className="academics-cv-card">
          <h3>✔ Innovation</h3>
          <p>We embrace new teaching methods and technologies.</p>
        </div>

        <div className="academics-cv-card">
          <h3>✔ Collaboration</h3>
          <p>We foster teamwork and peer learning.</p>
        </div>

      </div>

    </section>
  )
}

export default AcademicsCoreValues