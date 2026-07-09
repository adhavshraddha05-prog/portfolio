import React from "react";
import "./About.css";


function About() {
  return (
    <section className="about" id="about">

      <h2>About Me</h2>

      <p>
        Hello! I'm <span>Shraddha Shahaji Adhav</span>, a passionate
        Frontend React Developer pursuing Diploma in Computer Engineering.
      </p>

      <p>
        I enjoy designing responsive and user-friendly websites using
        HTML, CSS, JavaScript, React, and Bootstrap. I am also learning
        backend development using Express.js and Supabase.
      </p>

      <p>
        During my internship, I worked on React projects, CRUD operations,
        GitHub, APIs, Express.js, and AI integration using Groq and Gemini.
      </p>

      <div className="about-box">

        <div>
          <h3>Name</h3>
          <p>Shraddha Shahaji Adhav</p>
        </div>

        <div>
          <h3>Email</h3>
          <p>adhavshraddha05@gmail.com</p>
        </div>

        <div>
          <h3>Phone</h3>
          <p>+91 7558381235</p>
        </div>

        <div>
          <h3>Location</h3>
          <p>Maharashtra, India</p>
        </div>

      </div>

    </section>
  );
}

export default About;