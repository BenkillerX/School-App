import './AcademicsIntro.css'

const AcademicsIntro = () => {
  return (
    <section className='academics-intro'>

      <div className="academics-intro-container">

        <div className="academics-intro-image">
          <img src="/Studying.jpg" alt="Students Studying" />
        </div>

        <div className="academics-intro-text">
          <h2>Our Academic Programs</h2>
          <p>
            Founded in 1990, our school has been a cornerstone of educational excellence
            for over three decades. We offer a comprehensive curriculum that includes
            core subjects, advanced placement courses, and specialized programs in
            STEM, arts, and athletics.
          </p>
          <p>
            Our dedicated faculty and modern facilities ensure that every student
            receives personalized attention and the tools needed to succeed.
          </p>
        </div>

      </div>

    </section>
  )
}

export default AcademicsIntro