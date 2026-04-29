import './CTA.css'
import { Link } from 'react-router-dom'

const CTA = () => {
  return (
    <section className="cta-section">

      <div className="cta-container">
        <h2 className="cta-title">Give Your Child the Best Education</h2>

        <p className="cta-text">
          Join a school that is committed to excellence, discipline, and the
          overall development of every student.
        </p>

        <div className="cta-buttons">
          <Link to="/admission">
            <button className="cta-btn primary">Apply Now</button>
          </Link>

          <Link to="/contact">
            <button className="cta-btn secondary">Contact Us</button>
          </Link>
        </div>
      </div>

    </section>
  )
}

export default CTA