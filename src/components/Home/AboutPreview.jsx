import { Link } from "react-router-dom"
import "./AboutPreview.css"

const AboutPreview = () => {
  return (
    <section className="about-preview">
      
      <div className="about-left">
        <img src="/school.jpg" alt="School environment" />
      </div>

      <div className="about-right">
        <h2>About Our School</h2>
        <p>
          We are committed to providing high-quality education in a nurturing 
          and inspiring environment where every student is empowered to succeed.
        </p>

        <Link to="/about">
          <button className="about-btn">Learn More</button>
        </Link>
      </div>

    </section>
  )
}

export default AboutPreview