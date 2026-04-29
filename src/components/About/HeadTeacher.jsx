import './HeadTeacher.css'

const HeadTeacher = () => {
  return (
    <section className="headteacher-section">

      <h2 className="ht-title">Message from the Head Teacher</h2>

      <div className="ht-container">

        {/* IMAGE */}
        <div className="ht-image">
          <img src="/headteacher.jpg" alt="Head Teacher" />
        </div>

        {/* TEXT */}
        <div className="ht-text">
          <p className="ht-message">
            Welcome to GreenHills School. Our mission is to provide a nurturing 
            and inspiring environment where every child can grow academically, 
            socially, and morally. We are committed to excellence and to raising 
            future leaders who will make a positive impact in society.
          </p>

          <h3 className="ht-name">Mrs. Jane Doe</h3>
          <span className="ht-role">Head Teacher</span>
        </div>

      </div>

    </section>
  )
}

export default HeadTeacher