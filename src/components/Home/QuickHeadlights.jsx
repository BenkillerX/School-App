import './QuickHighlights.css'

const QuickHighlights = () => {
  return (
    <section className="quick-highlights">
      <h2 className="qh-title">Why Choose Our School</h2>

      <div className="qh-container">
        <div className="qh-card">
          <img src="/exam-success.jpg" alt="Exam Success" />
          <h3>100% Exam Success</h3>
          <p>Our students consistently achieve excellent academic results.</p>
        </div>

        <div className="qh-card">
          <img src="/modern-facilities.jpg" alt="Modern Facilities" />
          <h3>Modern Facilities</h3>
          <p>Equipped classrooms and labs for effective learning.</p>
        </div>

        <div className="qh-card">
          <img src="/qualified-staff.jpg" alt="Qualified Staff" />
          <h3>Qualified Staff</h3>
          <p>Experienced and dedicated teachers guiding every student.</p>
        </div>

        <div className="qh-card">
          <img src="/safe-enviroments.jpg" alt="Safe Environment" />
          <h3>Safe Environment</h3>
          <p>A secure and supportive space for growth and development.</p>
        </div>
      </div>
    </section>
  )
}

export default QuickHighlights