import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const { pathname } = useLocation();
  const isActive = (path) =>
    path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(path + "/");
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
              <Link to="/" className={isActive("/") ? "nav-active" : undefined}>Home</Link>
            </li>
            <li>
              <Link to="/about" className={isActive("/about") ? "nav-active" : undefined}>About Agency</Link>
            </li>
            <li
              className={openDesktopMenu === "portfolio" ? "open" : undefined}
              onMouseEnter={() => handleDesktopEnter("portfolio")}
              onMouseLeave={handleDesktopLeave}
            >
              <Link to="/portfolio" className={isActive("/portfolio") ? "nav-active" : undefined}>Portfolio</Link>
              <ul onMouseEnter={() => clearTimeout(hideTimerRef.current)} onMouseLeave={handleDesktopLeave}>
                <li>
                  <Link to="/portfolio#port-works"><i className="ri-star-line"></i>Best Work</Link>
                </li>
                <li>
                  <Link to="/portfolio#port-founders"><i className="ri-time-line"></i>Our Journey</Link>
                </li>
                <li>
                  <Link to="/portfolio#port-creative-portfolio"><i className="ri-gallery-line"></i>Our Creative Portfolio</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link to="/team" className={isActive("/team") ? "nav-active" : undefined}>Team</Link>
            </li>
            <li
              className={openDesktopMenu === "services" ? "open" : undefined}
              onMouseEnter={() => handleDesktopEnter("services")}
              onMouseLeave={handleDesktopLeave}
            >
              <Link to="/services" className={isActive("/services") ? "nav-active" : undefined}>Services</Link>
              <ul onMouseEnter={() => clearTimeout(hideTimerRef.current)} onMouseLeave={handleDesktopLeave}>
                <li>
                  <Link to="/services/digital-advertising" className={isActive("/services/digital-advertising") ? "nav-active" : undefined}><i className="ri-megaphone-line"></i>Digital Advertising</Link>
                </li>
                <li>
                  <Link to="/services/seo-sem-marketing" className={isActive("/services/seo-sem-marketing") ? "nav-active" : undefined}><i className="ri-search-line"></i>SEO / SEM Marketing</Link>
                </li>
                <li>
                  <Link to="/services/social-media-management" className={isActive("/services/social-media-management") ? "nav-active" : undefined}><i className="ri-instagram-line"></i>Social Media Management</Link>
                </li>
                <li>
                  <Link to="/services/product-design-strategies" className={isActive("/services/product-design-strategies") ? "nav-active" : undefined}><i className="ri-pen-nib-line"></i>Product Design &amp; Strategies</Link>
                </li>
                <li>
                  <Link to="/services/web-app-development" className={isActive("/services/web-app-development") ? "nav-active" : undefined}><i className="ri-code-s-slash-line"></i>Web &amp; App Development</Link>
                </li>
                <li>
                  <Link to="/services/outdoor-print-ads" className={isActive("/services/outdoor-print-ads") ? "nav-active" : undefined}><i className="ri-image-line"></i>Outdoor &amp; Print Ads</Link>
                </li>
                <li>
                  <Link to="/services/ecommerce" className={isActive("/services/ecommerce") ? "nav-active" : undefined}><i className="ri-shopping-cart-line"></i>E-Commerce</Link>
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
              <Link to="/clients" className={isActive("/clients") ? "nav-active" : undefined}>Clients</Link>
            </li>
            {/* <li><a href="case-studies.html">Case Studies</a></li> */}
            <li
              className={openDesktopMenu === "careers" ? "open" : undefined}
              onMouseEnter={() => handleDesktopEnter("careers")}
              onMouseLeave={handleDesktopLeave}
            >
              <Link to="/careers" className={isActive("/careers") ? "nav-active" : undefined}>Careers</Link>
              <ul onMouseEnter={() => clearTimeout(hideTimerRef.current)} onMouseLeave={handleDesktopLeave}>
                <li>
                  <Link to="/careers/internship" className={isActive("/careers/internship") ? "nav-active" : undefined}><i className="ri-user-add-line"></i>Internship</Link>
                </li>
                <li>
                  <Link to="/careers/join-fulltime" className={isActive("/careers/join-fulltime") ? "nav-active" : undefined}><i className="ri-briefcase-4-line"></i>Join Full Time</Link>
                </li>
                <li>
                  <Link to="/careers/freelance" className={isActive("/careers/freelance") ? "nav-active" : undefined}><i className="ri-computer-line"></i>Freelance</Link>
                </li>
                <li>
                  <Link to="/careers/influencer-signup" className={isActive("/careers/influencer-signup") ? "nav-active" : undefined}><i className="ri-star-line"></i>Influencer Sign Up</Link>
                </li>
                <li>
                  <Link to="/careers/hr-policy" className={isActive("/careers/hr-policy") ? "nav-active" : undefined}><i className="ri-file-list-3-line"></i>HR Policy</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link to="/connect" className={isActive("/connect") ? "nav-active" : undefined}>Connect</Link>
            </li>
          </ul>
          <div className="nav-controls">
            <Link to="/connect" className="nav-cta">
              Start a Project <i className="ri-arrow-right-up-line"></i>
            </Link>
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
            <Link to="/" className={isActive("/") ? "nav-active" : undefined} onClick={closeMobileMenu}>Home</Link>
          </li>
          <li>
            <Link to="/about" className={isActive("/about") ? "nav-active" : undefined} onClick={closeMobileMenu}>About Agency</Link>
          </li>
          <li>
            <button
              className={`mob-parent-btn${openMobSection === "mob-sub-portfolio" ? " open" : ""}${isActive("/portfolio") ? " nav-parent-active" : ""}`}
              data-target="mob-sub-portfolio"
              onClick={() => toggleMobSection("mob-sub-portfolio")}
            >
              Portfolio <i className="ri-arrow-down-s-line mob-arrow"></i>
            </button>
            <ul className={`mob-sub${openMobSection === "mob-sub-portfolio" ? " open" : ""}`} id="mob-sub-portfolio">
              <li>
                <Link to="/portfolio#port-works" onClick={closeMobileMenu}>Best Work</Link>
              </li>
              <li>
                <Link to="/portfolio#port-founders" onClick={closeMobileMenu}>Our Journey</Link>
              </li>
              <li>
                <Link to="/portfolio#port-creative-portfolio" onClick={closeMobileMenu}>Our Creative Portfolio</Link>
              </li>
            </ul>
          </li>
          {/* <li><a href="case-studies.html">Case Studies</a></li> */}
          <li>
            <Link to="/team" className={isActive("/team") ? "nav-active" : undefined} onClick={closeMobileMenu}>Team</Link>
          </li>
          <li>
            <button
              className={`mob-parent-btn${openMobSection === "mob-sub-services" ? " open" : ""}${isActive("/services") ? " nav-parent-active" : ""}`}
              data-target="mob-sub-services"
              onClick={() => toggleMobSection("mob-sub-services")}
            >
              Services <i className="ri-arrow-down-s-line mob-arrow"></i>
            </button>
            <ul className={`mob-sub${openMobSection === "mob-sub-services" ? " open" : ""}`} id="mob-sub-services">
              <li>
                <Link to="/services" className={isActive("/services") ? "nav-active" : undefined} onClick={closeMobileMenu}>All Services</Link>
              </li>
              <li>
                <Link to="/services/digital-advertising" className={isActive("/services/digital-advertising") ? "nav-active" : undefined} onClick={closeMobileMenu}>Digital Advertising</Link>
              </li>
              <li>
                <Link to="/services/seo-sem-marketing" className={isActive("/services/seo-sem-marketing") ? "nav-active" : undefined} onClick={closeMobileMenu}>SEO / SEM Marketing</Link>
              </li>
              <li>
                <Link to="/services/social-media-management" className={isActive("/services/social-media-management") ? "nav-active" : undefined} onClick={closeMobileMenu}>Social Media Management</Link>
              </li>
              <li>
                <Link to="/services/product-design-strategies" className={isActive("/services/product-design-strategies") ? "nav-active" : undefined} onClick={closeMobileMenu}>Product Design &amp; Strategies</Link>
              </li>
              <li>
                <Link to="/services/web-app-development" className={isActive("/services/web-app-development") ? "nav-active" : undefined} onClick={closeMobileMenu}>Web &amp; App Development</Link>
              </li>
              <li>
                <Link to="/services/outdoor-print-ads" className={isActive("/services/outdoor-print-ads") ? "nav-active" : undefined} onClick={closeMobileMenu}>Outdoor &amp; Print Ads</Link>
              </li>
              <li>
                <Link to="/services/ecommerce" className={isActive("/services/ecommerce") ? "nav-active" : undefined} onClick={closeMobileMenu}>E-Commerce</Link>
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
            <Link to="/clients" className={isActive("/clients") ? "nav-active" : undefined} onClick={closeMobileMenu}>Clients</Link>
          </li>
          <li>
            <button
              className={`mob-parent-btn${openMobSection === "mob-sub-career" ? " open" : ""}${isActive("/careers") ? " nav-parent-active" : ""}`}
              data-target="mob-sub-career"
              onClick={() => toggleMobSection("mob-sub-career")}
            >
              Careers <i className="ri-arrow-down-s-line mob-arrow"></i>
            </button>
            <ul className={`mob-sub${openMobSection === "mob-sub-career" ? " open" : ""}`} id="mob-sub-career">
              <li>
                <Link to="/careers/internship" className={isActive("/careers/internship") ? "nav-active" : undefined} onClick={closeMobileMenu}>Internship</Link>
              </li>
              <li>
                <Link to="/careers/join-fulltime" className={isActive("/careers/join-fulltime") ? "nav-active" : undefined} onClick={closeMobileMenu}>Join Full Time</Link>
              </li>
              <li>
                <Link to="/careers/freelance" className={isActive("/careers/freelance") ? "nav-active" : undefined} onClick={closeMobileMenu}>Freelance</Link>
              </li>
              <li>
                <Link to="/careers/influencer-signup" className={isActive("/careers/influencer-signup") ? "nav-active" : undefined} onClick={closeMobileMenu}>Influencer Sign Up</Link>
              </li>
              <li>
                <Link to="/careers/hr-policy" className={isActive("/careers/hr-policy") ? "nav-active" : undefined} onClick={closeMobileMenu}>HR Policy</Link>
              </li>
            </ul>
          </li>
          <li>
            <Link to="/connect" className={isActive("/connect") ? "nav-active" : undefined} onClick={closeMobileMenu}>Connect</Link>
          </li>
        </ul>
        <div className="mob-cta-wrap">
          <Link to="/connect" className="mob-cta" onClick={closeMobileMenu}>
            Start a Project <i className="ri-arrow-right-up-line"></i>
          </Link>
        </div>
      </div>
    </>
  );
}
