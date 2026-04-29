import './AcademicsStaff.css'

const AcademicsStaff = () => {
  return (
    <section className="academics-staff">

      <h2 className="academics-staff-title">Our Teaching Staff</h2>
      <p className="academics-staff-subtext">
        Meet the dedicated educators who inspire and guide our students.
      </p>

      <div className="academics-staff-container">

        <div className="academics-staff-card">
          <img src="/Math.webp" alt="Teacher" />
          <h3>Ms. Sarah Johnson</h3>
          <span>Math Teacher</span>
        </div>

        <div className="academics-staff-card">
          <img src="/science.jpg" alt="Teacher" />
          <h3>Mr. David Lee</h3>
          <span>Science Teacher</span>
        </div>

        <div className="academics-staff-card">
          <img src="/English.webp" alt="Teacher" />
          <h3>Mrs. Emily Chen</h3>
          <span>English Teacher</span>
        </div>

      </div>

    </section>
  )
}

export default AcademicsStaff