import './AdmissionIntro.css'

const AdmissionIntro = () => {
  return (
    <section className="admission-intro">
      <div className="admission-intro-container">
        <div className="admission-intro-image">
          <img src="/classroom.jpg" alt="Students in class" />
        </div>
        <div className="admission-intro-text">
          <h2>Admission Overview</h2>
          <p>
            Our admission process is simple, transparent and designed to welcome families
            who value strong academics, character development, and a nurturing school culture.
          </p>
          <p>
            You can apply online, submit the required documents, and prepare for our
            entrance assessment to secure a place for your child.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AdmissionIntro