import { Link } from 'react-router-dom'
import './Header.css'
import { useState } from 'react';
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
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/academics">Academics</Link></li>
              <li><Link to="/admission">Admission</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/news">News</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>
        </div>
        <div className='right-sect'>
            <button className='login-btn'>Login</button>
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
    <li><Link to="/" onClick={() => setSidebarOpen(false)}>Home</Link></li>
    <li><Link to="/about" onClick={() => setSidebarOpen(false)}>About</Link></li>
    <li><Link to="/academics" onClick={() => setSidebarOpen(false)}>Academics</Link></li>
    <li><Link to="/admission" onClick={() => setSidebarOpen(false)}>Admission</Link></li>
    <li><Link to="/gallery" onClick={() => setSidebarOpen(false)}>Gallery</Link></li>
    <li><Link to="/news" onClick={() => setSidebarOpen(false)}>News</Link></li>
    <li><Link to="/contact" onClick={() => setSidebarOpen(false)}>Contact</Link></li>
    <li><Link to="/login" onClick={() => setSidebarOpen(false)}><button>Login</button></Link></li>
  </ul>
</div>
      </header>
    </>
  )
}

export default Header
