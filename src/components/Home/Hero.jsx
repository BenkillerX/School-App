import { Link } from 'react-router-dom'
import './Hero.css'
const Hero = () => {
  return (
   <div className="home-hero-section">
  <div className="home-hero-content">
    <h1 className="home-hero-header">Raising Leaders Of Tomorrow</h1>
    <p className="home-hero-text">
      We are committed to providing quality education and fostering a nurturing
      environment for our students to thrive and succeed.
    </p>
    <div className="hero-buttons">

        <button>
          <Link to="/admission" className="admission-link">
          Apply Now
          </Link>
        </button>
    
      
        <button>
          <Link to="/contact" className="contact-link">
          Contact Us
          </Link>
        </button>
    </div>
  </div>
</div>
  )
}

export default Hero
