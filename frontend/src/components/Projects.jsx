import { useEffect, useState } from "react";
import axios from "axios";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/projects")
      .then((res) => setProjects(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <section
 className="projects"
 data-aos="zoom-in-up"
 id="projects">
      <h2>Projects</h2>

      {projects.map((project) => (
        <div
 className="project-card"
 data-aos="fade-up"
 key={project.id}>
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
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              <button>
                <FaGithub /> GitHub
              </button>
            </a>

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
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