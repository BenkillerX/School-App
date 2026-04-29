import './AdmissionSteps.css'

const AdmissionSteps = () => {
  const steps = [
    'Fill Application Form',
    'Submit Required Documents',
    'Attend Entrance Exam',
    'Receive Admission Decision'
  ]

  return (
    <section className="admission-steps">
      <div className="admission-section-header">
        <h2>How to Apply</h2>
        <p>Follow these four simple steps to begin your admission journey.</p>
      </div>

      <div className="admission-step-grid">
        {steps.map((step, index) => (
          <div key={step} className="admission-step-card">
            <span>{index + 1}</span>
            <p>{step}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AdmissionSteps