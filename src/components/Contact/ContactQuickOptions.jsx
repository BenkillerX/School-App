import './ContactQuickOptions.css'

const ContactQuickOptions = () => {
  const handleCall = () => {
    window.location.href = 'tel:+2345551234567'
  }

  const handleWhatsApp = () => {
    window.open('https://wa.me/08033885711', '_blank')
  }

  const handleEmail = () => {
    window.location.href = 'mailto:benedictakhere802@gmail.com'
  }

  return (
    <section className="contact-quick-options">
      <div className="contact-quick-container">
        <h2>Quick Contact Options</h2>
        <p>Choose the method that works best for you</p>

        <div className="quick-options-grid">
          <button onClick={handleCall} className="quick-option-btn call">
            <span className="option-icon">📞</span>
            <div className="option-content">
              <h3>Call Now</h3>
              <p>Speak directly with our admissions team</p>
            </div>
          </button>

          <button onClick={handleWhatsApp} className="quick-option-btn whatsapp">
            <span className="option-icon">💬</span>
            <div className="option-content">
              <h3>WhatsApp Chat</h3>
              <p>Quick responses via WhatsApp</p>
            </div>
          </button>

          <button onClick={handleEmail} className="quick-option-btn email">
            <span className="option-icon">📧</span>
            <div className="option-content">
              <h3>Send Email</h3>
              <p>Get detailed responses via email</p>
            </div>
          </button>
        </div>
      </div>
    </section>
  )
}

export default ContactQuickOptions