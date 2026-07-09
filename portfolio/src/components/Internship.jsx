import React from "react";
import "./Internship.css";

function Internship() {
  return (
    <section className="internship" id="internship">

      <h2>Internship Experience</h2>

      <div className="internship-card">

        <h3>Full Stack Web Development Intern</h3>

        <h4>Techpile Technology Pvt. Ltd.</h4>

        <p>Duration : May 2026 - June 2026</p>

        <ul>
          <li>Developed responsive web applications using React.js.</li>
          <li>Created reusable React components.</li>
          <li>Worked with Git and GitHub for version control.</li>
          <li>Integrated Supabase database.</li>
          <li>Implemented CRUD operations.</li>
          <li>Learned Express.js backend development.</li>
          <li>Integrated AI APIs like Groq and Gemini.</li>
        </ul>

      </div>

    </section>
  );
}

export default Internship;