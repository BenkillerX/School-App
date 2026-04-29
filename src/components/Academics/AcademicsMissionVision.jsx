import './AcademicsMissionVision.css'

const AcademicsMissionVision = () => {
  return (
    <section className='academics-mission-section'>

      <h2 className="academics-mission-title">Academic Mission & Vision</h2>

      <div className="academics-mission-container">

        {/* MISSION */}
        <div className="academics-mission-card">
          <h3> Our Mission</h3>
          <p>
            To deliver a rigorous and engaging academic program that fosters
            critical thinking, creativity, and a passion for lifelong learning,
            preparing students to excel in an ever-changing world.
          </p>
        </div>

        {/* VISION */}
        <div className="academics-mission-card">
          <h3>Our Vision</h3>
          <p>
            To be recognized as a premier educational institution where every
            student achieves academic excellence and develops the skills needed
            to become responsible global citizens.
          </p>
        </div>

      </div>

    </section>
  )
}

export default AcademicsMissionVision