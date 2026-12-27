import { useEffect, useState } from "react";
import ResumePdf from "../assets/Resume/praveenraj-resume.pdf";
import BrandLogo from "../assets/Images/Pr-logo.png";
import Icon from "./Icon";

const links = [["Projects", "#projects"], ["Experience", "#experience"], ["About", "#about"]];

const getInitialTheme = () => {
  try {
    const savedTheme = window.localStorage.getItem("portfolio-theme");

    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);
  const closeMenu = () => setIsOpen(false);

  // The open menu also closes on Escape or a tap outside the header.
  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event) => { if (event.key === "Escape") setIsOpen(false); };
    const closeOnOutside = (event) => { if (!event.target.closest("header.nav")) setIsOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // The selected theme still applies when browser storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 12);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const toggleTheme = () => setTheme((current) => current === "light" ? "dark" : "light");
  const nextTheme = theme === "light" ? "dark" : "light";

  return (
    <header className={`nav${isScrolled ? " scrolled" : ""}`}>
      <div className="nav-shell">
        <div className="nav-inner">
          <nav className="nav-links" aria-label="Primary navigation">
            {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a className="nav-logo" href="#top" aria-label="Praveen Raj home">
            <img src={BrandLogo} alt="" />
          </a>
          <div className="nav-actions">
            <button className="theme-toggle" type="button" aria-label={`Switch to ${nextTheme} mode`} title={`Switch to ${nextTheme} mode`} onClick={toggleTheme}>
              <Icon name={theme === "light" ? "dark_mode" : "light_mode"} />
            </button>
            <a className="nav-resume" href={ResumePdf} target="_blank" rel="noreferrer">Resume</a>
            <a className="button button-primary nav-cta" href="#contact" onClick={closeMenu}>Say hello</a>
            <button className={"nav-toggle " + (isOpen ? "open" : "")} type="button" aria-label="Toggle navigation menu" aria-expanded={isOpen} aria-controls="mobile-nav" onClick={() => setIsOpen((open) => !open)}><span /><span /><span /></button>
          </div>
        </div>
        <nav id="mobile-nav" className={"nav-mobile " + (isOpen ? "open" : "")} aria-label="Mobile navigation" aria-hidden={!isOpen} inert={!isOpen}>
          {links.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a href={ResumePdf} target="_blank" rel="noreferrer" onClick={closeMenu}>Resume</a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
