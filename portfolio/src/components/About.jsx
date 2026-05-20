import React, { useState } from "react";
import "./About.css";

const About = () => {
  
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-content">
          <h1>About Me</h1>
          <p>
            I'm Nikhil Sharma, a passionate React Developer who loves building
            modern and user-friendly web applications. I enjoy solving problems
            and continuously learning new technologies.
          </p>

          <a href="" target="_blank" rel="noopener noreferrer">
            <button className="btn">Visit LinkedIn</button>
          </a>
        </div>

        <div className="projects">
          <h1>My Projects</h1>

          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>Personal portfolio built using React.</p>
          </div>

          <div className="project-card">
            <h3>Todo App</h3>
            <p>A task management app with CRUD operations.</p>
          </div>

          <div className="project-card">
            <h3>Weather App</h3>
            <p>Shows real-time weather using API.</p>
          </div>
        </div>
      </div>

      {/* <p> {add}</p> */}
    </section>
  );
};

export default About;
