import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import HeroBlocks from "../components/HeroBlocks";
import AwsCertifiedLogo from "../assets/Images/aws-certified-wordmark.png";

const VISITOR_NAME_KEY = "portfolio-visitor-name";
const NAME_PROMPT_DISMISSED_KEY = "portfolio-name-prompt-dismissed";

const getStoredVisitorName = () => {
  try {
    return window.localStorage.getItem(VISITOR_NAME_KEY)?.trim() || "";
  } catch {
    return "";
  }
};

const isNamePromptDismissed = () => {
  try {
    return window.localStorage.getItem(NAME_PROMPT_DISMISSED_KEY) === "true";
  } catch {
    return false;
  }
};

const getGreeting = (hour) => {
  if (hour >= 5 && hour < 12) {
    return { title: "Good Morning", message: "Hope your day is off to a good start.", icon: "wb_twilight" };
  }

  if (hour >= 12 && hour < 17) {
    return { title: "Good Afternoon", message: "Glad you are here today!", icon: "wb_sunny" };
  }

  if (hour >= 17 && hour < 22) {
    return { title: "Good Evening", message: "Thanks for stopping by.", icon: "wb_twilight" };
  }

  return { title: "Hello", message: "Glad you found your way here.", icon: "dark_mode" };
};

const Hero = () => {
  const [now, setNow] = useState(() => new Date());
  const [visitorName, setVisitorName] = useState(getStoredVisitorName);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const dialogRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const openNameDialog = () => {
    if (dialogRef.current?.open) return;
    dialogRef.current.showModal();
    setIsDialogOpen(true);
    dialogRef.current.focus();
  };

  useEffect(() => {
    if (visitorName || isNamePromptDismissed()) return;

    const promptTimer = window.setTimeout(() => {
      openNameDialog();
    }, 1000);

    return () => window.clearTimeout(promptTimer);
  }, [visitorName]);

  const closeNameDialog = () => setIsDialogOpen(false);

  // Runs however the dialog closes (Skip, Escape or Continue), so it only prompts once.
  const handleDialogClose = () => {
    setIsDialogOpen(false);
    try {
      window.localStorage.setItem(NAME_PROMPT_DISMISSED_KEY, "true");
    } catch {
      // Without storage the prompt can only be dismissed for the current page.
    }
  };

  const saveVisitorName = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("visitorName") || "").trim().replace(/\s+/g, " ");

    if (!name) return;

    setVisitorName(name);
    try {
      window.localStorage.setItem(VISITOR_NAME_KEY, name);
    } catch {
      // Personalization still works for the current page when storage is unavailable.
    }
    setIsDialogOpen(false);
  };

  const greeting = getGreeting(now.getHours());

  return (
    <Reveal as="section" className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-top">
          <div className="hero-text">
            <div className="hero-greeting">
              <Icon className="greeting-icon" name={greeting.icon} />
              <p className="greeting-title">
                {greeting.title}{visitorName ? `, ${visitorName}` : ","}
              </p>
              <button
                className="greeting-name-button"
                type="button"
                aria-label={visitorName ? "Change your name" : "Add your name"}
                title={visitorName ? "Change your name" : "Add your name"}
                onClick={openNameDialog}
              >
                <Icon name="arrow_forward" />
              </button>
              <p className="greeting-welcome">{greeting.message}</p>
            </div>

            <div className="hero-message">
              <a className="hero-cert" href="#certification">
                <img className="aws-logo" src={AwsCertifiedLogo} alt="AWS Certified" width="619" height="96" />
              </a>
              <h1 id="hero-title">I build intelligent systems for work <span className="sketch-underline">that moves.</span></h1>
              <p className="lead">Agentic workflows, MCP tooling, and reliable backend systems that automate the repeatable parts of complex operations, with a human in the loop where it counts.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">View selected work <Icon name="arrow_forward" /></a>
                <a className="button button-secondary" href="#contact">Say Hello <Icon name="north_east" /></a>
              </div>
            </div>

          </div>
          <HeroBlocks />
        </div>

        <aside className="hero-facts" aria-label="Availability, focus, and tools">
          <article><p>Availability</p><span>Open to side projects and technical consultations. Currently looking for full-time roles.</span></article>
          <article><p>Focus</p><span>Agentic AI systems, MCP tooling, robust backend development, and LLM fine-tuning.</span></article>
          <article><p>Tools</p><span>Python, JavaScript, SQL, Pydantic AI, LangChain, LangGraph, Strands, FastMCP, FastAPI, RAG, Databricks, Amazon Bedrock, and AWS.</span></article>
        </aside>
      </div>

      <dialog className="visitor-dialog" ref={dialogRef} tabIndex="-1" aria-labelledby="visitor-dialog-title" onClose={handleDialogClose}>
        <motion.div
          initial={false}
          animate={isDialogOpen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: "easeOut" }}
          onAnimationComplete={() => {
            if (!isDialogOpen) dialogRef.current?.close();
          }}
        >
        <form method="dialog" onSubmit={saveVisitorName}>
          <p className="eyebrow">A quick hello</p>
          <h2 id="visitor-dialog-title">What should I call you?</h2>
          <p className="visitor-dialog-copy">Add your name to personalize your greeting.</p>
          <label htmlFor="visitor-name">Your name</label>
          <input
            id="visitor-name"
            name="visitorName"
            type="text"
            defaultValue={visitorName}
            maxLength="30"
            autoComplete="name"
            required
          />
          <div className="visitor-dialog-actions">
            <button type="button" className="button button-secondary" onClick={closeNameDialog}>Skip</button>
            <button type="submit" className="button button-primary">Continue <Icon name="arrow_forward" /></button>
          </div>
        </form>
        </motion.div>
      </dialog>
    </Reveal>
  );
};

export default Hero;
