import AboutPreview from './AboutPreview'
import AcademicsOverview from './AcademicsOverview'
import GalleryPreview from './GalleryPreview'
import Hero from './Hero'
import QuickHighlights from './QuickHeadlights'

const Home = () => {
  return (
    <div>
      <Hero />  
      <QuickHighlights/>
      <AboutPreview/>
      <AcademicsOverview/>
      <GalleryPreview/>
    </div>
  )
}

export default Home
