import './AdmissionFAQ.css'

const AdmissionFAQ = () => {
  return (
    <section className="admission-faq">
      <div className="admission-section-header">
        <h2>Frequently Asked Questions</h2>
        <p>Answers to the most common admission questions.</p>
      </div>

      <div className="admission-faq-grid">
        <div className="admission-faq-card">
          <h3>What age is required?</h3>
          <p>Students must meet the minimum age requirement for their chosen grade as defined by the school.</p>
        </div>
        <div className="admission-faq-card">
          <h3>Is there boarding?</h3>
          <p>Currently, we offer day school placements only. Please contact admissions for any future boarding updates.</p>
        </div>
      </div>
    </section>
  )
}

export default AdmissionFAQ