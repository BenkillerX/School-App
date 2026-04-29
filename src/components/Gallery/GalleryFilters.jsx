import './GalleryFilters.css'

const GalleryFilters = ({ activeFilter, onFilterChange }) => {
  const filters = ['All', 'Events', 'Classes', 'Sports', 'Facilities']

  return (
    <section className="gallery-filters">
      <div className="gallery-filters-container">
        {filters.map(filter => (
          <button
            key={filter}
            className={`gallery-filter-btn ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => onFilterChange(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
    </section>
  )
}

export default GalleryFilters