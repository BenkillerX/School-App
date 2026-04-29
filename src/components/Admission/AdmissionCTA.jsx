import './AdmissionCTA.css'
import { Link } from 'react-router-dom'

const AdmissionCTA = () => {
  return (
    <section className="admission-cta">
      <div className="admission-cta-container">
        <h2>Secure Your Child’s Future Today</h2>
        <p>
          Begin the admission process now and join a school where your child can
          thrive in learning, leadership and character.
        </p>
        <div className="admission-cta-buttons">
          <Link to="/contact">
            <button className="secondary">Contact Us</button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default AdmissionCTA