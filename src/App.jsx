import { Route, Routes } from 'react-router-dom'
import Home from './components/Home/Home'
import About from './components/About/About'
import Academics from './components/Academics/Academics'
import Admission from './components/Admission/Admission'
import Gallery from './components/Gallery/Gallery'

function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/about' element={<About/>} />
      <Route path='/academics' element={<Academics/>} />
      <Route path='/admission' element={<Admission/>} />
      <Route path='/gallery' element={<Gallery/>} />
    </Routes>
    </>
  )
}

export default App
