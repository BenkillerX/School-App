import './ContactCTA.css'
import { Link } from 'react-router-dom'

const ContactCTA = () => {
  return (
    <section className="contact-cta">
      <div className="contact-cta-container">
        <h2>Reach Out Today For Admission Info</h2>
        <p>
          Ready to join our community? Contact us today to learn more about
          our programs and start the admission process.
        </p>
        <div className="contact-cta-buttons">
          <Link to="/admission">
            <button className="primary">Apply Now</button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ContactCTA