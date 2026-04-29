import './SchoolFacilities.css'

const SchoolFacilities = () => {
  return (
    <section className="facilities-section">

      <h2 className="fac-title">Our Facilities</h2>
      <p className="fac-subtext">
        We provide a modern and well-equipped environment to support learning and development.
      </p>

      <div className="fac-container">

        <div className="fac-card">
          <img src="/ChemistryLab.jpg" alt="Science Lab" />
          <h3>Science Laboratory</h3>
          <p>Fully equipped labs for practical and hands-on learning experiences.</p>
        </div>

        <div className="fac-card">
          <img src="/libiary.jpg" alt="Library" />
          <h3>Library</h3>
          <p>A rich collection of books and resources to support academic excellence.</p>
        </div>

        <div className="fac-card">
          <img src="/ICT.jpg" alt="ICT Room" />
          <h3>ICT Room</h3>
          <p>Modern computer lab to enhance digital learning and innovation.</p>
        </div>

        <div className="fac-card">
          <img src="/track.jpg" alt="Sports Field" />
          <h3>Sports Facilities</h3>
          <p>Spacious fields and equipment for sports and physical development.</p>
        </div>

      </div>

    </section>
  )
}

export default SchoolFacilities