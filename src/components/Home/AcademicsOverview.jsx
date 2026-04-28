import { Link } from 'react-router-dom'
import "./AcademicsOverview.css"
const AcademicsOverview = () => {
  return (
  <section className="academics-overview">
  <h1 className="academics-preview-heading">Academics Overview</h1>

  <div className="academics-container">
    <div className="academic-card science">
      <h2>Science</h2>
      <p>
        A strong foundation in subjects like Physics, Chemistry, and Biology,
        preparing students for careers in medicine, engineering, and technology.
      </p>
    </div>

    <div className="academic-card arts">
      <h2>Arts</h2>
      <p>
        Focused on creativity and critical thinking through subjects like
        Literature, History, and Government, shaping future leaders and thinkers.
      </p>
    </div>

    <div className="academic-card commercial">
      <h2>Commercial</h2>
      <p>
        Equips students with business knowledge in Accounting, Economics, and
        Commerce for success in entrepreneurship and finance.
      </p>
    </div>
  </div>

  <Link to="/academics">
    <button className="view-btn">View All Programs</button>
  </Link>
</section>
  )
}

export default AcademicsOverview
