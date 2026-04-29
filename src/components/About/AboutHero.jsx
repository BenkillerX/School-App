import './AboutHero.css'

const AboutHero = () => {
  return (
    <section className='about-hero'>

      <div className="about-hero-container">

        <div className="about-text">
          <h1 className='about-hero-header'>Love & Unity</h1>

          <p className='about-hero-text'>
            At GreenHills, we believe in fostering a community built on love and unity.
            Our school brings together students, teachers, and staff in a supportive
            and inclusive environment where everyone can thrive.
          </p>

          <p className='about-hero-subtext'>
            We celebrate diversity and encourage every student to embrace their
            unique strengths while growing academically and socially.
          </p>

          <button className="about-btn">Contact Us</button>
        </div>
        {/* IMAGE SIDE */}
        <div className="about-image">
          <img src="/building1.jpg" alt="School Building" />
        </div>

      </div>

    </section>
  )
}

export default AboutHero