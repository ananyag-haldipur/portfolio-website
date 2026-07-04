function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <p className="hello">Hello, I'm</p>

        <h1>Ananya</h1>

        <h2>Computer Science Engineering Student</h2>

        <p className="hero-text">
          Computer Science Engineering student specializing in backend
          development, cloud computing, and software engineering.
          Skilled in Python, FastAPI, SQL, and AWS.
        </p>

        <div className="hero-buttons">
          <a href="#projects">
            <button>View Projects</button>
          </a>

          <a
            href="/resume.pdf"
            download="Ananya_Haldipur_Resume.pdf"
          >
            <button className="outline-btn">
              Download Resume
            </button>
          </a>
        </div>
      </div>

      <div className="hero-right">
        <div className="code-card">
          <h3>Tech Stack</h3>

          <p>💻 Python & FastAPI</p>
          <p>⚡ REST APIs</p>
          <p>🗄️ SQL & SQLite</p>
          <p>☁️ AWS Cloud</p>
          <p>🚀 React & JavaScript</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;