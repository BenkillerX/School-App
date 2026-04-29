import './AcademicsHead.css'

const AcademicsHead = () => {
  return (
    <section className="academics-head-section">

      <h2 className="academics-ht-title">Message from the Academic Director</h2>

      <div className="academics-ht-container">

        {/* IMAGE */}
        <div className="academics-ht-image">
          <img src="/headteacher.jpg" alt="Academic Director" />
        </div>

        {/* TEXT */}
        <div className="academics-ht-text">
          <p className="academics-ht-message">
            Our academics are designed to challenge and engage students at every level.
            Through innovative teaching methods and a comprehensive curriculum, we prepare
            our students for the rigors of higher education and the challenges of the modern world.
            Excellence is not just a goal; it's our standard.
          </p>

          <h3 className="academics-ht-name">Dr. John Smith</h3>
          <span className="academics-ht-role">Academic Director</span>
        </div>

      </div>

    </section>
  )
}

export default AcademicsHead