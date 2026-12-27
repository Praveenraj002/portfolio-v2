import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import SectionDoodles from "../components/SectionDoodles";

const Contact = () => (
  <section className="contact" id="contact">
    <Reveal className="contact-inner">
      <div className="contact-prompt">
        <SectionDoodles scene="contact" />
        <h2>Have a system worth simplifying?</h2>
        <a className="button button-primary" href="mailto:praveenrajslbusiness@gmail.com">
          Start a project <Icon name="arrow_forward" />
        </a>
      </div>
      <div className="contact-details">
        <div><p>Projects &amp; consulting</p><a href="mailto:praveenrajslbusiness@gmail.com">praveenrajslbusiness@gmail.com</a></div>
        <div><p>Full-time opportunities</p><a href="mailto:reachpraveenrajsl@gmail.com">reachpraveenrajsl@gmail.com</a></div>
      </div>
    </Reveal>
  </section>
);

export default Contact;
