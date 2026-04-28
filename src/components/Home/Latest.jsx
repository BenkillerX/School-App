import { Link } from 'react-router-dom'
import './Latest.css'

const Latest = () => {
  return (
    <section className='latestNewsSection'>
      <h1 className="latest-heading">Latest News</h1>

      <div className="latest-container">

        <div className="news-card">
          <h2>Resumption Date</h2>
          <p>
            We are excited to announce that the new academic session resumes on 
            September 1st, 2026. We look forward to welcoming our students back 
            for another year of learning and growth.
          </p>
        </div>

        <div className="news-card">
          <h2>Sports Competition</h2>
          <p>
            The annual school sports competition will be held on October 15th, 
            2026. Students are encouraged to participate and showcase their talents.
          </p>
        </div>

      </div>

      <Link to="/news">
        <button className='view-all-news'>View All News</button>
      </Link>
    </section>
  )
}

export default Latest