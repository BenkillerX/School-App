import { useState } from 'react'
import NewsHero from './NewsHero'
import NewsIntro from './NewsIntro'
import NewsFeatured from './NewsFeatured'
import NewsList from './NewsList'
import NewsSingle from './NewsSingle'
import NewsFilters from './NewsFilters'
import NewsCTA from './NewsCTA'

const News = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedNews, setSelectedNews] = useState(null)
  const [visibleNews, setVisibleNews] = useState(6)

  return (
    <div>
      <NewsHero />
      <NewsIntro />
      {!selectedNews ? (
        <>
          <NewsFeatured onNewsClick={setSelectedNews} />
          <NewsFilters
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
          <NewsList
            activeFilter={activeFilter}
            searchTerm={searchTerm}
            onNewsClick={setSelectedNews}
            visibleNews={visibleNews}
            onLoadMore={() => setVisibleNews(prev => prev + 6)}
          />
        </>
      ) : (
        <NewsSingle
          news={selectedNews}
          onBack={() => setSelectedNews(null)}
        />
      )}
      <NewsCTA />
    </div>
  )
}

export default News