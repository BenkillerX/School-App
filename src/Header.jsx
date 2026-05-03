import { NavLink } from 'react-router-dom'
import './Header.css'
import { useState } from 'react';
import { Link } from 'react-router-dom';
const Header = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <>
      <header>
        <div className='Left-section'>
            <img src="/logo.png" alt="Logo" />
            <h2>GreenHills</h2>
        </div>
        <div className='middle-section'>
          <nav>
            <ul className='nav-links'>
              <li><NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
              <li><NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink></li>
              <li><NavLink to="/academics" className={({ isActive }) => isActive ? 'active' : ''}>Academics</NavLink></li>
              <li><NavLink to="/admission" className={({ isActive }) => isActive ? 'active' : ''}>Admission</NavLink></li>
              <li><NavLink to="/gallery" className={({ isActive }) => isActive ? 'active' : ''}>Gallery</NavLink></li>
              <li><NavLink to="/news" className={({ isActive }) => isActive ? 'active' : ''}>News</NavLink></li>
              <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink></li>
            </ul>
          </nav>
        </div>
        <div className='right-sect'>
              <Link to="/login">
                <button className='login-btn'>Login</button>  
              </Link>
            <Link to="/signup">
              <button className='login-btn'>SignUp</button>
            </Link>
            <div className="menu-icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <div></div>
            <div></div>
            <div></div>
        </div>
        </div>
       {sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)}></div>}

<div className={`sidebar ${sidebarOpen ? "active" : ""}`}>
  
  <div className="close-icon" onClick={() => setSidebarOpen(false)}>
    &times;
  </div>

  <ul>
    <li><NavLink to="/" onClick={() => setSidebarOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
    <li><NavLink to="/about" onClick={() => setSidebarOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink></li>
    <li><NavLink to="/academics" onClick={() => setSidebarOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>Academics</NavLink></li>
    <li><NavLink to="/admission" onClick={() => setSidebarOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>Admission</NavLink></li>
    <li><NavLink to="/gallery" onClick={() => setSidebarOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>Gallery</NavLink></li>
    <li><NavLink to="/news" onClick={() => setSidebarOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>News</NavLink></li>
    <li><NavLink to="/contact" onClick={() => setSidebarOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink></li>
    <li><Link to="/login" onClick={() => setSidebarOpen(false)}><button>Login</button></Link></li>
    <li><Link to="/signup" onClick={() => setSidebarOpen(false)}><button>SignUp</button></Link></li>
  </ul>
</div>
      </header>
    </>
  )
}

export default Header
