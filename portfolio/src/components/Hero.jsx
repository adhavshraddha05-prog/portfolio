import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <h3>Hello, I'm</h3>

        <h1>Shraddha Shahaji Adhav</h1>

        <h2>Frontend React Developer</h2>

        <p>
          Passionate React Developer with knowledge of
          HTML, CSS, JavaScript, React, Supabase,
          Express.js and GitHub. I enjoy building modern,
          responsive and user-friendly web applications.
        </p>

        <div className="buttons">

          <a href="#contact">
            <button>Hire Me</button>
          </a>

          <a href="#">
            <button className="resume">Download Resume</button>
          </a>

        </div>

      </div>

      <div className="hero-right">
       
      </div>

    </section>
  );
}

export default Hero;