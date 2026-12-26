import Reveal from "../components/Reveal";
import Icon from "../components/Icon";

const Contact = () => (
  <section className="contact" id="contact">
    <Reveal className="contact-inner reveal-stagger">
      <div className="contact-prompt">
        <h2>Have a system worth simplifying?</h2>
        <a className="button button-primary" href="mailto:praveenrajslbusiness@gmail.com">
          Start a project <Icon name="arrow_forward" />
        </a>
      </div>
      <div className="contact-details">
        <div><p>Projects &amp; consulting</p><a href="mailto:praveenrajslbusiness@gmail.com">praveenrajslbusiness@gmail.com</a></div>
        <div><p>Full-time opportunities</p><a href="mailto:reachpraveenrajsl@gmail.com">reachpraveenrajsl@gmail.com</a></div>
        <div className="contact-socials">
          <p>Elsewhere</p>
          <span>
            <a href="https://www.linkedin.com/in/praveenraj002/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com/Praveenraj002" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://x.com/rajpraveen002" target="_blank" rel="noreferrer">X</a>
            <a href="https://www.instagram.com/praveenraj.webdev/" target="_blank" rel="noreferrer">Instagram</a>
          </span>
        </div>
      </div>
    </Reveal>
  </section>
);

export default Contact;
