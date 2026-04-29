import './AdmissionHero.css'
import { Link } from 'react-router-dom'

const AdmissionHero = () => {
  return (
    <section className="admission-hero">
      <div className="admission-hero-container">
        <div className="admission-hero-text">
          <p className="admission-label">ADMISSIONS</p>
          <h1>Start Your Child’s Journey With Us</h1>
          <p>
            Discover a welcoming school community where every student is supported
            to grow academically, socially and emotionally.
          </p>
          <Link to="/admission">
            <button className="admission-hero-btn">Apply Now</button>
          </Link>
        </div>
        <div className="admission-hero-image">
          <img src="/studentshallway.jpg" alt="Students walking in school" />
        </div>
      </div>
    </section>
  )
}

export default AdmissionHero