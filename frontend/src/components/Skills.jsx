function Skills() {
  const skills = [
    "Python",
    "FastAPI",
    "SQL",
    "SQLite",
    "AWS",
    "React",
    "JavaScript",
    "Git",
    "GitHub",
    "HTML",
    "CSS",
    "OOP",
    "DBMS"
  ];

  return (
    <section className="skills" id="skills">
      <h2>Skills</h2>

      <div className="skills-container">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;