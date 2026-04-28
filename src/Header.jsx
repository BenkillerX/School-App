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
    <li><Link to="/">Home</Link></li>
    <li><Link to="/about">About</Link></li>
    <li><Link to="/academics">Academics</Link></li>
    <li><Link to="/admission">Admission</Link></li>
    <li><Link to="/gallery">Gallery</Link></li>
    <li><Link to="/news">News</Link></li>
    <li><Link to="/contact">Contact</Link></li>
    <li><Link to="/login"><button>Login</button></Link></li>
  </ul>
</div>
      </header>
    </>
  )
}

export default Header
