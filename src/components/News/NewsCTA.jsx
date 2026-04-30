import './NewsCTA.css'
import { Link } from 'react-router-dom'

const NewsCTA = () => {
  return (
    <section className="news-cta">
      <div className="news-cta-container">
        <h2>Stay Connected With Our School</h2>
        <p>
          Never miss important updates, events, and announcements.
          Follow us and stay informed about everything happening at GreenHills School.
        </p>
        <div className="news-cta-buttons">
          <Link to="/contact">
            <button className="primary">Contact Us</button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NewsCTA