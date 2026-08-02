import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { useEffect } from "react";

function Projects() {
  useEffect(() => {
  if (window.AOS) {
    window.AOS.refresh();
  }
}, []);
  const projects = [
    {
      id: 1,
      title: "MERN Blog Platform with Comments",
      description:
        "Developed a full-stack blogging platform with JWT-based authentication. Implemented CRUD operations for blog posts, commenting, search, category filtering, and integrated MongoDB Atlas using REST APIs.",
      technologies: "React.js • Node.js • Express.js • MongoDB • JWT",
      github: "https://github.com/ananyag-haldipur/mern-blog-platform",
      demo: "",
    },
    {
      id: 2,
      title: "TaskFlow – Task Management System",
      description:
        "Built a full-stack task management application with secure authentication, task creation, updating, deletion, filtering, and responsive React UI integrated with REST APIs.",
      technologies: "React.js • Node.js • Express.js • MongoDB • JWT",
      github: "https://github.com/ananyag-haldipur/TaskFlow",
      demo: "",
    },
    {
      id: 3,
      title: "Aircraft Maintenance & Fault Tracking System",
      description:
        "Developed a backend aircraft maintenance tracking system using FastAPI. Designed REST APIs for fault lifecycle management with SQLAlchemy and SQLite.",
      technologies: "Python • FastAPI • SQLAlchemy • SQLite",
      github: "https://github.com/ananyag-haldipur/aircraft-maintenance-system",
      demo: "",
    },
    {
      id: 4,
      title: "PhotonRT – Glass Refraction Ray Tracer",
      description:
        "Developed a ray tracing renderer supporting reflections, glass refraction, recursive ray tracing, Snell's Law, shadows, and anti-aliasing.",
      technologies: "C++ • Computer Graphics",
      github: "https://github.com/ananyag-haldipur/PhotonRT",
      demo: "",
    },
    {
      id: 5,
      title: "MERN E-Commerce App",
      description:
        "Built a MERN-based e-commerce application featuring user authentication, product catalog, shopping cart, and order management using REST APIs.",
      technologies: "React.js • Node.js • Express.js • MongoDB",
      github: "https://github.com/ananyag-haldipur/mern-ecommerce-app",
      demo: "",
    },
  ];

  return (
    <section
  className="projects"
  id="projects"
  data-aos="zoom-in-up"
>
      <h2>Projects</h2>

      {projects.map((project) => (
        <div
  className="project-card"
  key={project.id}
  data-aos="fade-up"
  data-aos-delay={project.id * 100}
>
          <h3>{project.title}</h3>

          <div className="tech-badges">
            {project.technologies.split("•").map((tech, index) => (
              <span key={index} className="badge">
                {tech.trim()}
              </span>
            ))}
          </div>

          <p>{project.description}</p>

          <div className="project-buttons">
            <a href={project.github} target="_blank" rel="noreferrer">
              <button>
                <FaGithub /> GitHub
              </button>
            </a>

            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer">
                <button className="outline-btn">
                  <FaExternalLinkAlt /> Live Demo
                </button>
              </a>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Projects;