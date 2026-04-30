import { useState } from 'react'
import './ContactInfoForm.css'

const ContactInfoForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section className="contact-info-form">
      <div className="contact-info-form-container">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <div className="contact-details">
            <div className="contact-detail">
              <span className="contact-icon">📍</span>
              <div>
                <h3>Address</h3>
                <p>123 Education Street<br />GreenHills City, GC 12345</p>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon">📞</span>
              <div>
                <h3>Phone Number</h3>
                <p>+234(555) 123-4567</p>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon">📧</span>
              <div>
                <h3>Email Address</h3>
                <p>info@greenhillsschool.edu</p>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon">🕒</span>
              <div>
                <h3>Working Hours</h3>
                <p>Monday - Friday: 8:00 AM - 5:00 PM<br />Saturday: 9:00 AM - 1:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <h2>Send us a Message</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+234 000 000 000"
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell us how we can help you..."
                rows="5"
              />
            </div>
            <button type="submit" className="contact-submit-btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default ContactInfoForm