import './AcademicsFacilities.css'

const AcademicsFacilities = () => {
  return (
    <section className="academics-facilities-section">

      <h2 className="academics-fac-title">Academic Facilities</h2>
      <p className="academics-fac-subtext">
        State-of-the-art facilities designed to enhance learning and discovery.
      </p>

      <div className="academics-fac-container">

        <div className="academics-fac-card">
          <h3>Classrooms</h3>
          <p>Modern, technology-equipped classrooms for interactive learning.</p>
        </div>

        <div className="academics-fac-card">
          <h3>Science Labs</h3>
          <p>Advanced laboratories for hands-on experiments and research.</p>
        </div>

        <div className="academics-fac-card">
          <h3>Computer Labs</h3>
          <p>High-performance computers and software for digital education.</p>
        </div>

        <div className="academics-fac-card">
          <h3>Library</h3>
          <p>Extensive collection of books and online resources.</p>
        </div>

      </div>

    </section>
  )
}

export default AcademicsFacilities