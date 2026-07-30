import { TypeAnimation } from "react-type-animation";
function Hero() {
  return (
   <section 
 className="hero"
 data-aos="fade-up"
id="home">
      <div 
 className="hero-left"
 data-aos="fade-right"
>
        <p className="hello">Hello, I'm</p>

        <h1>Ananya Gangadhar Haldipur</h1>

        <h2>
<TypeAnimation
  sequence={[
    "Full Stack Developer",
    2000,
    "Backend Engineer",
    2000,
    "Cloud Computing Enthusiast",
    2000,
    "MERN Stack Developer",
    2000,
  ]}
  wrapper="span"
  speed={50}
  repeat={Infinity}
/>
</h2>

        <p className="hero-text">
  Computer Science Engineering student with hands-on experience in
  full-stack development, backend engineering, and cloud computing.
  Skilled in MERN Stack, FastAPI, Python, SQL, MongoDB, AWS, and REST
  APIs. Passionate about building scalable software solutions with
  strong software engineering fundamentals.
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

     <div
 className="hero-right"
 data-aos="fade-left"
>
  <div className="code-card">

    <h3>Developer Profile</h3>

    <p>🎓 B.E. Computer Science Engineering</p>

    <p>📍 Bengaluru, India</p>

    <p>⭐ CGPA: 8.6 / 10</p>

    <p>💻 Full-Stack Developer</p>

    <p>☁️ Cloud Computing</p>

    <p>🚀 MERN • FastAPI • AWS</p>

  </div>
</div>
    </section>
  );
}

export default Hero;