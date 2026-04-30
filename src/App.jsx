import { Route, Routes } from 'react-router-dom'
import Home from './components/Home/Home'
import About from './components/About/About'
import Academics from './components/Academics/Academics'
import Admission from './components/Admission/Admission'
import Gallery from './components/Gallery/Gallery'
import News from './components/News/News'
import Contact from './components/Contact/Contact'
import ScrollToTop from './ScrollTop'

function App() {

  return (
    <>
    <ScrollToTop />
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/about' element={<About/>} />
      <Route path='/academics' element={<Academics/>} />
      <Route path='/admission' element={<Admission/>} />
      <Route path='/gallery' element={<Gallery/>} />
      <Route path='/news' element={<News/>} />
      <Route path='/contact' element={<Contact/>} />
    </Routes>
    </>
  )
}

export default App
