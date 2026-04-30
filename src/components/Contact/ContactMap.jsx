import './ContactMap.css'

const ContactMap = () => {
  return (
    <section className="contact-map">
      <div className="contact-map-container">
        <h2>Find Us</h2>
        <p>Visit our campus located in the heart of GreenHills City</p>

        <div className="map-placeholder">
          <div className="map-content">
            <div className="map-icon">📍</div>
            <h3>GreenHills School Campus</h3>
            <p>123 Education Street, GreenHills City, GC 12345</p>
            <div className="map-directions">
              <button className="directions-btn">Get Directions</button>
            </div>
          </div>
          <div className="map-visual">
            {/* Placeholder for map - in a real implementation, this would be a Google Maps embed */}
            <div className="map-embed-placeholder">
              <span>🗺️ Interactive Map</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactMap