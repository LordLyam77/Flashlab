import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [theme, setTheme] = useState("dark");
  const [scrolled, setScrolled] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobSection, setOpenMobSection] = useState(null);

  const hideTimerRef = useRef(null);
  const themeToggleRef = useRef(null);

  // Load saved theme on mount
  useEffect(() => {
    const saved = localStorage.getItem("flashlab-theme") || "dark";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  // Navbar scroll shadow
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close desktop dropdowns on Escape
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") setOpenDesktopMenu(null);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  function handleThemeToggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("flashlab-theme", next);

    if (themeToggleRef.current) {
      themeToggleRef.current.style.transform = "rotate(360deg) scale(1.15)";
      setTimeout(() => {
        if (themeToggleRef.current) themeToggleRef.current.style.transform = "";
      }, 400);
    }
  }

  function handleDesktopEnter(key) {
    clearTimeout(hideTimerRef.current);
    setOpenDesktopMenu(key);
  }

  function handleDesktopLeave() {
    hideTimerRef.current = setTimeout(() => setOpenDesktopMenu(null), 150);
  }

  function toggleMobSection(id) {
    setOpenMobSection((prev) => (prev === id ? null : id));
  }

  function closeMobileMenu() {
    setMobileOpen(false);
    setOpenMobSection(null);
  }

  return (
    <>
      {/* LOGO BAR */}
      <div className="site-logo-bar">
        <a href="#">
          <img
            src="/images/logos/flashlab-logo.png"
            alt="Flashlab Creative"
            className="logo-light"
            id="siteLogoImgLight"
          />
          <img
            src="/images/logos/flashlab-logo-dark.png"
            alt="Flashlab Creative"
            className="logo-dark"
            id="siteLogoImgDark"
          />
        </a>
      </div>

      {/* NAVBAR */}
      <nav className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar">
        <div className="nav-wrap">
          <ul className="nav-links" id="navLinks">
            <li>
              <a href="index.html" className="nav-active">Home</a>
            </li>
            <li>
              <a href="about.html">About Agency</a>
            </li>
            <li
              className={openDesktopMenu === "portfolio" ? "open" : undefined}
              onMouseEnter={() => handleDesktopEnter("portfolio")}
              onMouseLeave={handleDesktopLeave}
            >
              <a href="portfolio.html">Portfolio</a>
              <ul onMouseEnter={() => clearTimeout(hideTimerRef.current)} onMouseLeave={handleDesktopLeave}>
                <li>
                  <a href="portfolio.html#port-works"><i className="ri-star-line"></i>Best Work</a>
                </li>
                <li>
                  <a href="portfolio.html#port-founders"><i className="ri-time-line"></i>Our Journey</a>
                </li>
                <li>
                  <a href="portfolio.html#port-creative-portfolio"><i className="ri-gallery-line"></i>Our Creative Portfolio</a>
                </li>
              </ul>
            </li>
            <li>
              <a href="team.html">Team</a>
            </li>
            <li
              className={openDesktopMenu === "services" ? "open" : undefined}
              onMouseEnter={() => handleDesktopEnter("services")}
              onMouseLeave={handleDesktopLeave}
            >
              <a href="services.html">Services</a>
              <ul onMouseEnter={() => clearTimeout(hideTimerRef.current)} onMouseLeave={handleDesktopLeave}>
                <li>
                  <a href="html/services/digital-advertising.html"><i className="ri-megaphone-line"></i>Digital Advertising</a>
                </li>
                <li>
                  <a href="html/services/seo-sem-marketing.html"><i className="ri-search-line"></i>SEO / SEM Marketing</a>
                </li>
                <li>
                  <a href="html/services/social-media-management.html"><i className="ri-instagram-line"></i>Social Media Management</a>
                </li>
                <li>
                  <a href="html/services/product-design-strategies.html"><i className="ri-pen-nib-line"></i>Product Design &amp; Strategies</a>
                </li>
                <li>
                  <a href="html/services/web-app-development.html"><i className="ri-code-s-slash-line"></i>Web &amp; App Development</a>
                </li>
                <li>
                  <a href="html/services/outdoor-print-ads.html"><i className="ri-image-line"></i>Outdoor &amp; Print Ads</a>
                </li>
                <li>
                  <a href="html/services/ecommerce.html"><i className="ri-shopping-cart-line"></i>E-Commerce</a>
                </li>
                <li>
                  <a href="html/services/trademark-registration.html"><i className="ri-shield-check-line"></i>Trademark Registration</a>
                </li>
                <li>
                  <a href="html/services/photography-video.html"><i className="ri-camera-line"></i>Photography &amp; Video</a>
                </li>
                <li>
                  <a href="html/services/event-production.html"><i className="ri-calendar-event-line"></i>Event Production</a>
                </li>
                <li>
                  <a href="html/services/media-consulting.html"><i className="ri-chat-voice-line"></i>Media Consulting</a>
                </li>
                <li>
                  <a href="html/services/animation-motion.html"><i className="ri-video-line"></i>Animation &amp; Motion</a>
                </li>
              </ul>
            </li>
            <li>
              <a href="clients.html">Clients</a>
            </li>
            {/* <li><a href="case-studies.html">Case Studies</a></li> */}
            <li
              className={openDesktopMenu === "careers" ? "open" : undefined}
              onMouseEnter={() => handleDesktopEnter("careers")}
              onMouseLeave={handleDesktopLeave}
            >
              <Link to="/careers">Careers</Link>
              <ul onMouseEnter={() => clearTimeout(hideTimerRef.current)} onMouseLeave={handleDesktopLeave}>
                <li>
                  <Link to="/careers/internship"><i className="ri-user-add-line"></i>Internship</Link>
                </li>
                <li>
                  <Link to="/careers/join-fulltime"><i className="ri-briefcase-4-line"></i>Join Full Time</Link>
                </li>
                <li>
                  <Link to="/careers/freelance"><i className="ri-computer-line"></i>Freelance</Link>
                </li>
                <li>
                  <Link to="/careers/influencer-signup"><i className="ri-star-line"></i>Influencer Sign Up</Link>
                </li>
                <li>
                  <Link to="/careers/hr-policy"><i className="ri-file-list-3-line"></i>HR Policy</Link>
                </li>
              </ul>
            </li>
            <li>
              <a href="connect.html">Connect</a>
            </li>
          </ul>
          <div className="nav-controls">
            <a href="connect.html" className="nav-cta">
              Start a Project <i className="ri-arrow-right-up-line"></i>
            </a>
            <button
              type="button"
              className="theme-toggle"
              id="themeToggle"
              aria-label="Toggle theme"
              ref={themeToggleRef}
              onClick={handleThemeToggle}
            >
              <i className={theme === "dark" ? "ri-sun-line" : "ri-moon-line"} id="themeIcon"></i>
            </button>
            <button
              type="button"
              className={`hamburger${mobileOpen ? " open" : ""}`}
              id="hamburger"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mob-overlay${mobileOpen ? " active" : ""}`} id="mobOverlay" onClick={closeMobileMenu}></div>
      <div className={`mob-menu${mobileOpen ? " active" : ""}`} id="mobMenu" aria-hidden={!mobileOpen}>
        <button className="mob-close" id="mobClose" aria-label="Close menu" onClick={closeMobileMenu}>
          <i className="ri-close-line"></i>
        </button>
        <ul className="mob-links">
          <li>
            <a href="index.html" className="mob-active" onClick={closeMobileMenu}>Home</a>
          </li>
          <li>
            <a href="about.html" onClick={closeMobileMenu}>About Agency</a>
          </li>
          <li>
            <button
              className={`mob-parent-btn${openMobSection === "mob-sub-portfolio" ? " open" : ""}`}
              data-target="mob-sub-portfolio"
              onClick={() => toggleMobSection("mob-sub-portfolio")}
            >
              Portfolio <i className="ri-arrow-down-s-line mob-arrow"></i>
            </button>
            <ul className={`mob-sub${openMobSection === "mob-sub-portfolio" ? " open" : ""}`} id="mob-sub-portfolio">
              <li>
                <a href="portfolio.html#port-works" onClick={closeMobileMenu}>Best Work</a>
              </li>
              <li>
                <a href="portfolio.html#port-founders" onClick={closeMobileMenu}>Our Journey</a>
              </li>
              <li>
                <a href="portfolio.html#port-creative-portfolio" onClick={closeMobileMenu}>Our Creative Portfolio</a>
              </li>
            </ul>
          </li>
          {/* <li><a href="case-studies.html">Case Studies</a></li> */}
          <li>
            <a href="team.html" onClick={closeMobileMenu}>Team</a>
          </li>
          <li>
            <button
              className={`mob-parent-btn${openMobSection === "mob-sub-services" ? " open" : ""}`}
              data-target="mob-sub-services"
              onClick={() => toggleMobSection("mob-sub-services")}
            >
              Services <i className="ri-arrow-down-s-line mob-arrow"></i>
            </button>
            <ul className={`mob-sub${openMobSection === "mob-sub-services" ? " open" : ""}`} id="mob-sub-services">
              <li>
                <a href="html/services/digital-advertising.html" onClick={closeMobileMenu}>Digital Advertising</a>
              </li>
              <li>
                <a href="html/services/seo-sem-marketing.html" onClick={closeMobileMenu}>SEO / SEM Marketing</a>
              </li>
              <li>
                <a href="html/services/social-media-management.html" onClick={closeMobileMenu}>Social Media Management</a>
              </li>
              <li>
                <a href="html/services/product-design-strategies.html" onClick={closeMobileMenu}>Product Design &amp; Strategies</a>
              </li>
              <li>
                <a href="html/services/web-app-development.html" onClick={closeMobileMenu}>Web &amp; App Development</a>
              </li>
              <li>
                <a href="html/services/outdoor-print-ads.html" onClick={closeMobileMenu}>Outdoor &amp; Print Ads</a>
              </li>
              <li>
                <a href="html/services/ecommerce.html" onClick={closeMobileMenu}>E-Commerce</a>
              </li>
              <li>
                <a href="html/services/trademark-registration.html" onClick={closeMobileMenu}>Trademark Registration</a>
              </li>
              <li>
                <a href="html/services/photography-video.html" onClick={closeMobileMenu}>Photography &amp; Video</a>
              </li>
              <li>
                <a href="html/services/event-production.html" onClick={closeMobileMenu}>Event Production</a>
              </li>
              <li>
                <a href="html/services/media-consulting.html" onClick={closeMobileMenu}>Media Consulting</a>
              </li>
              <li>
                <a href="html/services/animation-motion.html" onClick={closeMobileMenu}>Animation &amp; Motion</a>
              </li>
            </ul>
          </li>
          <li>
            <a href="clients.html" onClick={closeMobileMenu}>Clients</a>
          </li>
          <li>
            <button
              className={`mob-parent-btn${openMobSection === "mob-sub-career" ? " open" : ""}`}
              data-target="mob-sub-career"
              onClick={() => toggleMobSection("mob-sub-career")}
            >
              Careers <i className="ri-arrow-down-s-line mob-arrow"></i>
            </button>
            <ul className={`mob-sub${openMobSection === "mob-sub-career" ? " open" : ""}`} id="mob-sub-career">
              <li>
                <Link to="/careers/internship" onClick={closeMobileMenu}>Internship</Link>
              </li>
              <li>
                <Link to="/careers/join-fulltime" onClick={closeMobileMenu}>Join Full Time</Link>
              </li>
              <li>
                <Link to="/careers/freelance" onClick={closeMobileMenu}>Freelance</Link>
              </li>
              <li>
                <Link to="/careers/influencer-signup" onClick={closeMobileMenu}>Influencer Sign Up</Link>
              </li>
              <li>
                <Link to="/careers/hr-policy" onClick={closeMobileMenu}>HR Policy</Link>
              </li>
            </ul>
          </li>
          <li>
            <a href="connect.html" onClick={closeMobileMenu}>Connect</a>
          </li>
        </ul>
        <div className="mob-cta-wrap">
          <a href="connect.html" className="mob-cta" onClick={closeMobileMenu}>
            Start a Project <i className="ri-arrow-right-up-line"></i>
          </a>
        </div>
      </div>
    </>
  );
}
