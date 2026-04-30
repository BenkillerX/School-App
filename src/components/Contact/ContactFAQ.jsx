import './ContactFAQ.css'

const ContactFAQ = () => {
  const faqs = [
    {
      question: "What are your school hours?",
      answer: "Our school operates from Monday to Friday, 8:00 AM to 3:00 PM for regular classes. Office hours are 8:00 AM to 5:00 PM."
    },
    {
      question: "How can I apply for admission?",
      answer: "You can apply online through our admission form, visit our office in person, or contact our admissions team for guidance on the application process."
    },
    {
      question: "Do you offer transportation services?",
      answer: "Yes, we provide safe and reliable transportation services for students living within our designated pickup zones. Contact our office for route information."
    },
    {
      question: "What extracurricular activities are available?",
      answer: "We offer a wide range of activities including sports, arts, music, drama, science clubs, and community service programs."
    }
  ]

  return (
    <section className="contact-faq">
      <div className="contact-faq-container">
        <h2>Frequently Asked Questions</h2>
        <p>Find answers to common questions about our school</p>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ContactFAQ