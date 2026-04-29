import { useState } from 'react'
import GalleryHero from './GalleryHero'
import GalleryIntro from './GalleryIntro'
import GalleryFilters from './GalleryFilters'
import GalleryGrid from './GalleryGrid'
import GalleryCTA from './GalleryCTA'

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All')

  return (
    <div>
      <GalleryHero />
      <GalleryIntro />
      <GalleryFilters activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      <GalleryGrid activeFilter={activeFilter} />
      <GalleryCTA />
    </div>
  )
}

export default Gallery