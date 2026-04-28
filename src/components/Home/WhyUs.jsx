import './WhyUs.css'

const WhyUs = () => {
  return (
    <section className="why-us">

      <h2 className="why-title">Why Choose Our School</h2>

      <div className="why-container">

        <div className="why-card">
          <h3>Academic Excellence</h3>
          <p>We maintain high academic standards with consistent student success.</p>
        </div>

        <div className="why-card">
          <h3>Experienced Teachers</h3>
          <p>Our qualified staff are dedicated to guiding every student.</p>
        </div>

        <div className="why-card">
          <h3>Modern Facilities</h3>
          <p>We provide well-equipped classrooms, labs, and learning resources.</p>
        </div>

        <div className="why-card">
          <h3>Safe Environment</h3>
          <p>A secure and supportive environment where students thrive.</p>
        </div>

      </div>

      {/* CTA SECTION */}
      <div className="why-cta">
        <h3>Enroll Your Child Today</h3>
        <p>Give your child the opportunity to succeed in a supportive learning environment.</p>
        <button className="cta-btn">Apply Now</button>
      </div>

    </section>
  )
}

export default WhyUs