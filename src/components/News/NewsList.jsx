import './NewsList.css'

const NewsList = ({ activeFilter, searchTerm, onNewsClick, visibleNews, onLoadMore }) => {
  const allNews = [
    {
      id: 2,
      title: "Mid-Term Examination Schedule Released",
      date: "April 20, 2026",
      excerpt: "The mid-term examination schedule for all grades has been finalized and is now available for download.",
      category: "Exams",
      content: "Dear parents and students, the mid-term examination schedule has been released. Examinations will commence on May 5th and continue through May 15th. Please ensure all students are prepared and have all necessary materials. Study leave will be granted from April 28th to May 2nd. For any queries regarding the examination schedule, please contact the academic office."
    },
    {
      id: 3,
      title: "Parent-Teacher Conference Dates Announced",
      date: "April 18, 2026",
      excerpt: "Mark your calendars for the upcoming parent-teacher conferences scheduled for next month.",
      category: "Announcements",
      content: "We are pleased to announce the dates for the upcoming parent-teacher conferences. These conferences provide an excellent opportunity for parents to discuss their child's progress, academic performance, and any concerns they may have. The conferences will be held on May 20th and 21st from 9:00 AM to 5:00 PM. Appointments can be scheduled through the school's online portal starting April 25th."
    },
    {
      id: 4,
      title: "Sports Day 2026: A Day of Athletic Excellence",
      date: "April 15, 2026",
      excerpt: "Get ready for an exciting day of sports competitions, team spirit, and school pride.",
      category: "Events",
      content: "Sports Day 2026 promises to be an unforgettable celebration of athletic achievement and school spirit. Students from all grades will participate in various track and field events, team sports, and individual competitions. The event will feature traditional house competitions, special performances, and awards ceremonies. Parents and family members are encouraged to attend and cheer for their children. The event will take place on May 10th at the school sports complex."
    },
    {
      id: 5,
      title: "New STEM Program Launch",
      date: "April 12, 2026",
      excerpt: "Introducing our comprehensive STEM education program designed to prepare students for future careers in science and technology.",
      category: "Announcements",
      content: "We are excited to launch our new STEM (Science, Technology, Engineering, and Mathematics) program starting from the next academic year. This comprehensive program will provide students with hands-on learning experiences, advanced laboratory facilities, and partnerships with leading technology companies. The program includes robotics workshops, coding classes, and real-world project-based learning opportunities. Students will have access to state-of-the-art equipment and will be mentored by industry professionals."
    },
    {
      id: 6,
      title: "School Library Expansion Complete",
      date: "April 10, 2026",
      excerpt: "Our newly expanded library now offers more books, digital resources, and study spaces for students.",
      category: "Announcements",
      content: "The school library expansion project has been completed successfully. The new facility now spans over 5,000 square feet and includes a dedicated digital learning center, quiet study pods, and an expanded collection of over 50,000 books and resources. The library features modern furniture, comfortable reading areas, and advanced technology including e-book readers and research databases. Students can now access a wider range of educational materials and enjoy a more conducive learning environment."
    },
    {
      id: 7,
      title: "Cultural Festival Highlights",
      date: "April 8, 2026",
      excerpt: "Celebrating diversity and creativity through traditional dances, music, and cultural performances.",
      category: "Events",
      content: "The annual Cultural Festival showcased the rich diversity of our student body through spectacular performances of traditional dances, music, and cultural displays from various countries and regions. Students presented authentic costumes, prepared traditional foods, and performed cultural ceremonies. The festival promoted understanding and appreciation of different cultures while celebrating the unique talents of our students. The event concluded with an awards ceremony recognizing outstanding performances and cultural presentations."
    },
    {
      id: 8,
      title: "Final Examination Guidelines",
      date: "April 5, 2026",
      excerpt: "Important guidelines and preparation tips for the upcoming final examinations.",
      category: "Exams",
      content: "As we approach the final examinations, we want to ensure all students are well-prepared and understand the examination procedures. Examinations will be conducted in accordance with international standards with proper invigilation and security measures. Students are advised to review their notes regularly, practice past papers, and maintain a healthy study routine. Special counseling sessions are available for students who need additional support. Parents are encouraged to provide a supportive home environment during this important period."
    }
  ]

  const filteredNews = allNews.filter(news => {
    const matchesFilter = activeFilter === 'All' || news.category === activeFilter
    const matchesSearch = news.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         news.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const displayedNews = filteredNews.slice(0, visibleNews)

  return (
    <section className="news-list">
      <div className="news-list-container">
        {displayedNews.map(news => (
          <div key={news.id} className="news-item">
            <div className="news-item-content">
              <span className="news-category">{news.category}</span>
              <h3>{news.title}</h3>
              <p className="news-date">{news.date}</p>
              <p className="news-excerpt">{news.excerpt}</p>
              <button
                onClick={() => onNewsClick(news)}
                className="news-read-more"
              >
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>

      {displayedNews.length < filteredNews.length && (
        <div className="news-load-more">
          <button onClick={onLoadMore} className="load-more-btn">
            Load More News
          </button>
        </div>
      )}
    </section>
  )
}

export default NewsList