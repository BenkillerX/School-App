import './AdmissionRequirements.css'

const AdmissionRequirements = () => {
  return (
    <section className="admission-requirements">
      <div className="admission-section-header">
        <h2>Admission Requirements</h2>
        <p>Complete these documents before submitting your application.</p>
      </div>

      <div className="admission-req-list">
        <div className="admission-req-card">✔ Completed Application Form</div>
        <div className="admission-req-card">✔ Passport Photographs</div>
        <div className="admission-req-card">✔ Previous School Results</div>
        <div className="admission-req-card">✔ Birth Certificate</div>
      </div>
    </section>
  )
}

export default AdmissionRequirements