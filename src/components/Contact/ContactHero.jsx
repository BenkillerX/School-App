import './ContactHero.css'

const ContactHero = () => {
  return (
    <section className="contact-hero">
      <div className="contact-hero-container">
        <div className="contact-hero-text">
          <p className="contact-label">CONTACT US</p>
          <h1>We'd Love to Hear From You</h1>
          <p>
            Whether you have questions about admissions, need information about our programs,
            or want to connect with our community, we're here to help.
          </p>
        </div>
        <div className="contact-hero-image">
          <img src="/exam-success2.jpg" alt="Contact us" />
        </div>
      </div>
    </section>
  )
}

export default ContactHero