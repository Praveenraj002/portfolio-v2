import Reveal from "../components/Reveal";
import ToolRing from "../components/ToolRing";
import RingScene from "../components/RingScene";
import AwsCertifiedLogo from "../assets/Images/aws-certified-wordmark.png";

const About = () => {
  return (
    <section className="section about" id="about">
      <Reveal className="section-inner">
        <div className="section-title">
          <h2>About me</h2>
        </div>
        <div className="about-body">
          <div className="about-intro">
            <div className="tool-stage">
              <RingScene />
              <ToolRing />
            </div>
            <div className="about-text">
              <p>
                My name is Praveen Raj Sankar. I&apos;m a software engineer who builds things that think. My focus sits at the intersection of AI systems, backend infrastructure, and the kind of engineering that makes complex operations feel effortless to the people using them.
              </p>
              <p>
                Beyond my full-time work, I build focused systems that help people
                run their studios, document their thinking, and stay consistent as
                they grow. I care about readable code, humane timelines, and making
                complex software feel quieter.
              </p>
            </div>
          </div>
          <div className="about-meta">
            <div>
              <p className="meta-label">Based in</p>
              <p>Chennai, TN, India</p>
            </div>
            <div>
              <p className="meta-label">Working on</p>
              <p>Agentic AI systems & MCP tooling</p>
            </div>
            <div>
              <p className="meta-label">Other interests</p>
              <p>Finance, photography, and reading</p>
            </div>
          </div>
          <div className="certification-card" id="certification">
            <img className="aws-logo" src={AwsCertifiedLogo} alt="AWS Certified" width="619" height="96" />
            <div className="certification-copy">
              <h3>AWS Generative AI Developer - Professional</h3>
              <p>Certification · Amazon Web Services · 2026</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default About;
