import './NewsHero.css'

const NewsHero = () => {
  return (
    <section className="news-hero">
      <div className="news-hero-container">
        <div className="news-hero-text">
          <p className="news-label">NEWS & ANNOUNCEMENTS</p>
          <h1>Stay Updated With School Activities</h1>
          <p>
            Keep up with the latest happenings, important announcements,
            and exciting events at GreenHills School.
          </p>
        </div>
        <div className="news-hero-image">
          <img src="/bulletn.webp" alt="School bulletin board" />
        </div>
      </div>
    </section>
  )
}

export default NewsHero