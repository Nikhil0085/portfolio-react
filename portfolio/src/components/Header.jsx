import React from 'react'
import "./Header.css"
import nikhil from '../assets/nikhil.jpeg'

const Header = () => {
  return (
    <div>
      <>
        <section className="header">
          <div className="header-container">
            <div className="header-content">
              <h1>Hi, I'm Nikhil Sharma</h1>
              <h2>Frontend Developer</h2>
              <p>I build clean and modern web interfaces using React.</p>

              <button className="btn">Hire Me</button>
            </div>

            <div className="header-image">
              <img src={nikhil} alt="profile" />
            </div>
          </div>
        </section>
      </>
    </div>
  );
}

export default Header
