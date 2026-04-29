import './GalleryCTA.css'
import { Link } from 'react-router-dom'

const GalleryCTA = () => {
  return (
    <section className="gallery-cta">
      <div className="gallery-cta-container">
        <h2>Experience Our School Environment</h2>
        <p>
          See for yourself what makes our school special. Join our community
          and give your child the opportunity to thrive in this vibrant learning space.
        </p>
        <div className="gallery-cta-buttons">
          <Link to="/admission">
            <button className="primary">Apply Now</button>
          </Link>
          <Link to="/contact">
            <button className="secondary">Contact Us</button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default GalleryCTA