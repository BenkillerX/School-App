import AboutPreview from './AboutPreview'
import AcademicsOverview from './AcademicsOverview'
import Hero from './Hero'
import QuickHighlights from './QuickHeadlights'

const Home = () => {
  return (
    <div>
      <Hero />  
      <QuickHighlights/>
      <AboutPreview/>
      <AcademicsOverview/>
    </div>
  )
}

export default Home
