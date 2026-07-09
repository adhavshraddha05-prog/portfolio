import React from "react";
import "./Contact.css";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">

      <h2>Contact Me</h2>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Let's Connect</h3>

          <p>
            Feel free to contact me for internships, projects,
            or collaboration opportunities.
          </p>

          <p><FaEnvelope /> adhavshraddha05@gmail.com</p>

          <p><FaPhone /> +91 7558381235</p>

          <p><FaGithub /> github.com/yourgithub</p>

          <p><FaLinkedin /> linkedin.com/in/yourlinkedin</p>

        </div>

        <form className="contact-form">

          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <textarea rows="6" placeholder="Message"></textarea>

          <button>Send Message</button>

        </form>

      </div>

    </section>
  );
}

export default Contact;