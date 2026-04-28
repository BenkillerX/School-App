import AboutPreview from './AboutPreview'
import AcademicsOverview from './AcademicsOverview'
import GalleryPreview from './GalleryPreview'
import Hero from './Hero'
import Latest from './Latest'
import QuickHighlights from './QuickHeadlights'
import WhyUs from './WhyUs'

const Home = () => {
  return (
    <div>
      <Hero />  
      <QuickHighlights/>
      <AboutPreview/>
      <AcademicsOverview/>
      <GalleryPreview/>
      <Latest/>
      <WhyUs/>
    </div>
  )
}

export default Home
