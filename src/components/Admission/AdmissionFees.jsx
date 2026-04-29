import './AdmissionFees.css'
import { Link } from 'react-router-dom'

const AdmissionFees = () => {
  return (
    <section className="admission-fees">
      <div className="admission-fees-container">
        <div>
          <h2>Affordable & Flexible Tuition</h2>
          <p>
            We offer competitive school fees and flexible payment options designed
            to make quality education accessible for every family.
          </p>
          <ul>
            <li>Transparent tuition fees with no hidden costs</li>
            <li>Installment plans available</li>
            <li>Scholarship and sibling discount options</li>
          </ul>
          <Link to="/contact">
            <button>Contact School for Full Details</button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default AdmissionFees