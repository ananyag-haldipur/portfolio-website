function Certifications() {
  const certs = [
    "Cloud Computing Training – CORIZO",
    "Data Analytics Training – Unlox",
    "SWAYAM – Prompt Engineering (90/100)",
    "TCS iON Career Edge",
    "JPMorgan Software Engineering – Forage",
    "Deloitte Data Analytics – Forage",
    "Tata GenAI – Forage",
    "KPMG Career Catalyst – Advisory"
  ];

  return (
    <section className="skills" id="certifications">
      <h2>Certifications</h2>

      <div className="skills-container">
        {certs.map((cert, index) => (
          <div className="skill-card" key={index}>
            {cert}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;