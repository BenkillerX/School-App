import './CoreValues.css'

const CoreValues = () => {
  return (
    <section className="core-values">

      <h2 className="cv-title">Our Core Values</h2>
      <p className="cv-subtext">
        The principles that guide our teaching, learning, and community.
      </p>

      <div className="cv-container">

        <div className="cv-card">
          <h3>Excellence</h3>
          <p>We strive for the highest standards in academics and character.</p>
        </div>

        <div className="cv-card">
          <h3>Integrity</h3>
          <p>We promote honesty, responsibility, and strong moral values.</p>
        </div>

        <div className="cv-card">
          <h3>Respect</h3>
          <p>We value diversity and treat everyone with dignity and fairness.</p>
        </div>

        <div className="cv-card">
          <h3>Innovation</h3>
          <p>We encourage creativity and critical thinking in learning.</p>
        </div>

        <div className="cv-card">
          <h3>Discipline</h3>
          <p>We build self-control and responsibility in our students.</p>
        </div>

        <div className="cv-card">
          <h3>Care</h3>
          <p>We create a supportive and nurturing environment for all.</p>
        </div>

      </div>

    </section>
  )
}

export default CoreValues