import './AcademicsHero.css'

const AcademicsHero = () => {
  return (
    <section className='academics-hero'>

      <div className="academics-hero-container">

        <div className="academics-text">
          <h1 className='academics-hero-header'>Excellence in Education</h1>

          <p className='academics-hero-text'>
            Our academics program is designed to challenge and inspire students,
            providing a comprehensive curriculum that prepares them for success
            in higher education and beyond.
          </p>

          <p className='academics-hero-subtext'>
            We offer a wide range of subjects, advanced placement courses,
            and extracurricular activities to support holistic development.
          </p>

        </div>
        {/* IMAGE SIDE */}
        <div className="academics-image">
          <img src="/classroom.jpg" alt="Classroom" />
        </div>

      </div>

    </section>
  )
}

export default AcademicsHero