function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Python", "Java", "JavaScript", "C"],
    },
    {
      title: "Frontend",
      skills: ["React.js", "HTML", "CSS"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT"],
    },
    {
      title: "Database",
      skills: ["MySQL", "MongoDB", "SQLite", "SQLAlchemy"],
    },
    {
      title: "Cloud & Tools",
      skills: ["AWS", "Git", "GitHub", "VS Code"],
    },
    {
      title: "Core CS",
      skills: [
        "DSA",
        "OOP",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
      ],
    },
  ];

  return (
    <section
 className="skills"
 data-aos="fade-up"
 id="skills">
      <h2>Skills</h2>

      {skillCategories.map((category) => (
        <div key={category.title} style={{ marginBottom: "40px" }}>
          <h3
            style={{
              color: "#a78bfa",
              marginBottom: "20px",
            }}
          >
            {category.title}
          </h3>

          <div className="skills-container">
            {category.skills.map((skill) => (
              <div
 className="skill-card"
 data-aos="zoom-in"
 key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Skills;