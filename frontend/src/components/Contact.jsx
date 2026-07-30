import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section
 className="contact"
 data-aos="fade-up"
 id="contact">
      <h2>Contact</h2>

      <div className="contact-links">
        <a href="mailto:ananyaghaldipur@gmail.com">
          <FaEnvelope />
          <span>ananyaghaldipur@gmail.com</span>
        </a>

        <a
          href="https://github.com/ananyag-haldipur"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
          <span>GitHub</span>
        </a>

        <a
          href="https://linkedin.com/in/ananya-haldipur-86a962352"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
          <span>LinkedIn</span>
        </a>
      </div>
    </section>
  );
}

export default Contact;