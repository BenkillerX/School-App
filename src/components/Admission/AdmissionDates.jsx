import './AdmissionDates.css'

const AdmissionDates = () => {
  return (
    <section className="admission-dates">
      <div className="admission-section-header">
        <h2>Important Dates</h2>
        <p>Keep track of the key admission milestones for the academic year.</p>
      </div>

      <div className="admission-date-grid">
        <div className="admission-date-card">
          <span>📅</span>
          <h3>Application Opens</h3>
          <p>June 15, 2026</p>
        </div>
        <div className="admission-date-card">
          <span>📅</span>
          <h3>Entrance Exam</h3>
          <p>July 10, 2026</p>
        </div>
        <div className="admission-date-card">
          <span>📅</span>
          <h3>Resumption Date</h3>
          <p>September 1, 2026</p>
        </div>
      </div>
    </section>
  )
}

export default AdmissionDates