import './AcademicsCTA.css'
import { Link } from 'react-router-dom'

const AcademicsCTA = () => {
  return (
    <section className="academics-cta-section">

      <div className="academics-cta-container">
        <h2 className="academics-cta-title">Join Our Academic Community Today</h2>

        <p className="academics-cta-text">
          Experience world-class education that prepares students for success
          in college and beyond.
        </p>

        <div className="academics-cta-buttons">
          <Link to="/admission">
            <button className="academics-cta-btn primary">Apply Now</button>
          </Link>

          <Link to="/contact">
            <button className="academics-cta-btn secondary">Contact Us</button>
          </Link>
        </div>
      </div>

    </section>
  )
}

export default AcademicsCTA