import { Link } from 'react-router-dom'
import './GalleryPreview.css'
const GalleryPreview = () => {
  return (
    <>
    <h1 className="gallery-preview-heading">Past Events</h1>
    <div className="gallery-preview">
      <div className="gallery-item">
        <img src="/CulturalDay.jpg" alt="Gallery Preview" />
        <p>Cultural Day Event</p>
      </div>
      <div className="gallery-item">
        <img src="/ChemistryLab.jpg" alt="Gallery Preview"/>
        <p>Chemistry Lab</p>
      </div>
      <div className="gallery-item">
        <img src="/HigherEducation.jpg" alt="Gallery Preview"/>
        <p>School Grounds</p>
      </div>
      <div className="gallery-item">
        <img src="/staff.jpg" alt="Gallery Preview"/>
        <p>Qualified Staff</p>
      </div>
    </div>
    <Link to="/gallery">
    <button className='gallery-event-btn'>View All Events</button>
    </Link>
    </>
  )
}

export default GalleryPreview
