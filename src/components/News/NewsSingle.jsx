import './NewsSingle.css'

const NewsSingle = ({ news, onBack }) => {
  return (
    <section className="news-single">
      <div className="news-single-container">
        <button onClick={onBack} className="news-back-btn">
          ← Back to News
        </button>

        <article className="news-article">
          <header className="news-article-header">
            <span className="news-category">{news.category}</span>
            <h1>{news.title}</h1>
            <p className="news-date">{news.date}</p>
          </header>

  

          <div className="news-article-content">
            <p>{news.content}</p>
          </div>
        </article>
      </div>
    </section>
  )
}

export default NewsSingle