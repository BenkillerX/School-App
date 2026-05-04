import { Route, Routes } from 'react-router-dom'
import Home from './components/Home/Home'
import About from './components/About/About'
import Academics from './components/Academics/Academics'
import Admission from './components/Admission/Admission'
import Gallery from './components/Gallery/Gallery'
import News from './components/News/News'
import Contact from './components/Contact/Contact'
import ScrollToTop from './ScrollTop'
import SignUp from './components/SignUp/SignUp'
import Admin from './components/admin/Admin'
import Login from './components/Login/Login'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import Header from './Header'
import Footer from './Footer'

function App() {

  return (
    <>
    <Header/>
    <ScrollToTop />
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/about' element={<About/>} />
      <Route path='/academics' element={<Academics/>} />
      <Route path='/admission' element={<Admission/>} />
      <Route path='/gallery' element={<Gallery/>} />
      <Route path='/news' element={<News/>} />
      <Route path='/contact' element={<Contact/>} />
      <Route path='/signup' element={<SignUp/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/admin' element={<Admin/>}/>
    </Routes>
    <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="light" />
    <Footer/>
    </>
  )
}

export default App
