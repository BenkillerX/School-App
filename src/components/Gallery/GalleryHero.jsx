import './GalleryHero.css'

const GalleryHero = () => {
  return (
    <section className="gallery-hero">
      <div className="gallery-hero-container">
        <div className="gallery-hero-text">
          <p className="gallery-label">GALLERY</p>
          <h1>Life at Our School in Pictures</h1>
          <p>
            Explore the vibrant moments, achievements, and community spirit that make
            our school a special place for learning and growth.
          </p>
        </div>
        <div className="gallery-hero-image">
          <img src="/school-entrancne.jpg" alt="School entrance" />
        </div>
      </div>
    </section>
  )
}

export default GalleryHero