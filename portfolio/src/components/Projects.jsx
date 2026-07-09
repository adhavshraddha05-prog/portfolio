import React from "react";
import "./Projects.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projectData = [
  {
    title: "TrendyCart E-Commerce",
    description:
      "A responsive React e-commerce website with product cards, categories, and modern UI.",
    tech: "React, CSS, JavaScript",
    github: "https://github.com/yourusername/trendycart",
    demo: "https://your-demo.vercel.app",
  },
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio website showcasing skills, projects, internship, and contact details.",
    tech: "React, CSS",
    github: "https://github.com/yourusername/portfolio",
    demo: "https://your-portfolio.vercel.app",
  },
  {
    title: "CRUD App",
    description:
      "CRUD application using React and Supabase for data management.",
    tech: "React, Supabase",
    github: "https://github.com/yourusername/crud-app",
    demo: "https://crud-app.vercel.app",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>

      <div className="project-container">
        {projectData.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <h4>{project.tech}</h4>

            <div className="project-btn">
              <a href={project.github} target="_blank" rel="noreferrer">
                <FaGithub /> GitHub
              </a>

              <a href={project.demo} target="_blank" rel="noreferrer">
                <FaExternalLinkAlt /> Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;