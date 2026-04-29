import './AdmissionForm.css'

const AdmissionForm = () => {
  return (
    <section className="admission-form-section">
      <div className="admission-section-header">
        <h2>Admission Form</h2>
        <p>Complete the form below to submit your application.</p>
      </div>

      <form className="admission-form">
        <div className="admission-form-grid">
          <label>
            Name
            <input type="text" placeholder="Full Name" />
          </label>
          <label>
            Email
            <input type="email" placeholder="Email Address" />
          </label>
          <label>
            Phone
            <input type="tel" placeholder="Phone Number" />
          </label>
          <label>
            Class Applying For
            <select>
              <option>Choose Class</option>
              <option>Grade 1</option>
              <option>Grade 2</option>
              <option>Grade 3</option>
              <option>Grade 4</option>
            </select>
          </label>
        </div>

        <label className="admission-message-label">
          Message (Optional)
          <textarea placeholder="Tell us about your child or any questions." />
        </label>

        <button className="admission-submit-btn" onClick={() => alert("Form successfully submitted")}>Submit Application</button>
      </form>
    </section>
  )
}

export default AdmissionForm