import './NewsFeatured.css'

const NewsFeatured = ({ onNewsClick }) => {
  const featuredNews = {
    id: 1,
    title: "Annual Science Fair Winners Announced",
    date: "April 25, 2026",
    image: "/just.jpg",
    excerpt: "Congratulations to all participants in this year's Science Fair! Our students showcased incredible innovation and creativity in their projects.",
    category: "Events",
    content: "The annual Science Fair was a resounding success with over 200 projects displayed across various categories including Physics, Chemistry, Biology, and Environmental Science. Students from grades 6-12 participated, demonstrating their understanding of scientific principles through hands-on experiments and presentations. The judges were impressed by the quality of research and the innovative solutions proposed by our young scientists. Special recognition goes to the winners in each category who will represent our school at the regional science competition."
  }

  return (
    <section className="news-featured">
      <div className="news-featured-container">
        <div className="news-featured-image">
          <img src={featuredNews.image} alt={featuredNews.title} />
        </div>
        <div className="news-featured-content">
          <span className="news-category">{featuredNews.category}</span>
          <h2>{featuredNews.title}</h2>
          <p className="news-date">{featuredNews.date}</p>
          <p className="news-excerpt">{featuredNews.excerpt}</p>
          <button
            onClick={() => onNewsClick(featuredNews)}
            className="news-read-more"
          >
            Read More →
          </button>
        </div>
      </div>
    </section>
  )
}

export default NewsFeatured