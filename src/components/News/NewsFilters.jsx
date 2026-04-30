import './NewsFilters.css'

const NewsFilters = ({ activeFilter, onFilterChange, searchTerm, onSearchChange }) => {
  const filters = ['All', 'Events', 'Exams', 'Announcements']

  return (
    <section className="news-filters">
      <div className="news-filters-container">
        <div className="news-search">
          <input
            type="text"
            placeholder="Search news..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <div className="news-category-filters">
          {filters.map(filter => (
            <button
              key={filter}
              className={`news-filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => onFilterChange(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default NewsFilters