import { useState } from 'react'
import './GalleryGrid.css'

const GalleryGrid = ({ activeFilter }) => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [visibleImages, setVisibleImages] = useState(9)

  const images = [
    { id: 1, src: '/classroom1.jpg', alt: 'Classroom activity', category: 'Classes', caption: 'Students engaged in group learning' },
    { id: 2, src: '/sports-field.jpg', alt: 'Sports field', category: 'Sports', caption: 'Students playing soccer' },
    { id: 3, src: '/school-event.jpg', alt: 'School event', category: 'Events', caption: 'Annual school fair celebration' },
    { id: 4, src: '/science-lab.jpg', alt: 'Science lab', category: 'Facilities', caption: 'Modern science laboratory' },
    { id: 5, src: '/library.jpg', alt: 'Library', category: 'Facilities', caption: 'Well-stocked school library' },
    { id: 6, src: '/graduation.jpg', alt: 'Graduation ceremony', category: 'Events', caption: 'Proud graduates receiving certificates' },
    { id: 7, src: '/art-class.jpg', alt: 'Art class', category: 'Classes', caption: 'Creative art and craft session' },
    { id: 8, src: '/basketball.jpg', alt: 'Basketball game', category: 'Sports', caption: 'Inter-house basketball tournament' },
    { id: 9, src: '/assembly.jpg', alt: 'School assembly', category: 'Events', caption: 'Morning assembly and announcements' },
    { id: 10, src: '/computer-lab.jpg', alt: 'Computer lab', category: 'Facilities', caption: 'State-of-the-art computer facilities' },
    { id: 11, src: '/music-class.jpg', alt: 'Music class', category: 'Classes', caption: 'Music and performing arts' },
    { id: 12, src: '/swimming.jpg', alt: 'Swimming pool', category: 'Sports', caption: 'Swimming lessons and activities' }
  ]

  const filteredImages = activeFilter === 'All'
    ? images
    : images.filter(img => img.category === activeFilter)

  const displayedImages = filteredImages.slice(0, visibleImages)

  const handleImageClick = (image) => {
    setSelectedImage(image)
  }

  const handleCloseModal = () => {
    setSelectedImage(null)
  }

  const handleLoadMore = () => {
    setVisibleImages(prev => prev + 9)
  }

  return (
    <section className="gallery-grid-section">
      <div className="gallery-grid">
        {displayedImages.map(image => (
          <div
            key={image.id}
            className="gallery-item"
            onClick={() => handleImageClick(image)}
          >
            <img src={image.src} alt={image.alt} />
            <div className="gallery-overlay">
              <span>{image.category}</span>
            </div>
          </div>
        ))}
      </div>

      {displayedImages.length < filteredImages.length && (
        <div className="gallery-load-more">
          <button onClick={handleLoadMore} className="load-more-btn">
            Load More Images
          </button>
        </div>
      )}

      {selectedImage && (
        <div className="gallery-modal" onClick={handleCloseModal}>
          <div className="gallery-modal-content" onClick={e => e.stopPropagation()}>
            <img src={selectedImage.src} alt={selectedImage.alt} />
            <div className="gallery-modal-info">
              <p>{selectedImage.caption}</p>
              <button onClick={handleCloseModal} className="modal-close-btn">×</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default GalleryGrid