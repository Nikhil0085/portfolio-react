import React from 'react'
import "./Home.css";
import profile from "../assets/profile.jpeg";
import { Link } from 'react-router-dom';
import Footer from './Footer';
import About from './about';
const Home = () => {
  return (
    <div>
      <section className="home">
        <div className="home-container">
          <div className="home-content">
            <h1>I'm Nikhil Sharma</h1>
            <h2>React Developer</h2>
            <p>
              I create modern, responsive, and user-friendly websites using
              React. Passionate about frontend development and UI design.
            </p>

            <div className="home-buttons">
              <a href="/resume.pdf" download>
                <button className="btn">Download CV</button>
              </a>
              <a href="https://wa.me/919876543210" target="_blank">
                <button className="btn-outline">Contact Me</button>
              </a>
            </div>
          </div>

          <div className="home-image">
            <img src={profile} alt="profile" />
          </div>
        </div>
      </section>
      <About />
     
    </div>
  );
}

export default Home
