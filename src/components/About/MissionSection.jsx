import './MissionSection.css'

const MissionSection = () => {
  return (
    <section className='mission-section'>

      <h2 className="mission-title">Our Mission & Vision</h2>

      <div className="mission-container">

        {/* MISSION */}
        <div className="mission-card">
          <h3>Our Mission</h3>
          <p>
            To provide high-quality education that nurtures intellectual growth,
            character development, and lifelong learning in a safe and supportive
            environment.
          </p>
        </div>

        {/* VISION */}
        <div className="mission-card">
          <h3>Our Vision</h3>
          <p>
            To be a leading institution recognized for excellence in education,
            innovation, and the development of future leaders who positively
            impact society.
          </p>
        </div>

      </div>

    </section>
  )
}

export default MissionSection