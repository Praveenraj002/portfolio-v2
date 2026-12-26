import { useEffect, useState } from "react";

const formatChennaiTime = (date) => new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
}).format(date);

const Footer = () => {
  const [now, setNow] = useState(() => new Date());
  const currentYear = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
  }).format(now);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="footer" id="footer">
      <div className="footer-inner">
        <div className="footer-about">
          <p className="footer-name">Praveen Raj Sankar</p>
          <p>©{currentYear}</p>
          <p className="footer-location">Chennai, IN</p>
          <time className="footer-time" dateTime={now.toISOString()}>{formatChennaiTime(now)} IST</time>
        </div>
        <nav className="footer-column" aria-label="Footer">
          <p>Explore</p>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="footer-column">
          <p>Elsewhere</p>
          <a href="https://www.linkedin.com/in/praveenraj002/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/Praveenraj002" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://x.com/rajpraveen002" target="_blank" rel="noreferrer">X</a>
          <a href="https://www.instagram.com/praveenraj.webdev/" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
