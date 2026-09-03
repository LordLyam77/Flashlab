import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const [logoError, setLogoError] = useState(false);
  const [backTopActive, setBackTopActive] = useState(false);

  useEffect(() => {
    function onScroll() {
      setBackTopActive(window.scrollY > 400);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setOpenRole(role) {
    sessionStorage.setItem("openRole", role);
  }

  return (
    <>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <a href="index.html" className="nav-active">
                {logoError ? (
                  <span
                    style={{
                      fontFamily: "Bebas Neue,sans-serif",
                      fontSize: "1.5rem",
                      letterSpacing: "2px",
                      color: "#fff",
                    }}
                  >
                    FLASHLAB CREATIVE
                  </span>
                ) : (
                  <img
                    src="/images/logos/flashlab-logo-dark.png"
                    alt="Flashlab Creative"
                    onError={() => setLogoError(true)}
                  />
                )}
              </a>
            </div>
            <p>
              Goa's leading creative &amp; digital marketing agency where imagination meets reality. Born in Margao
              in 2016, we craft unforgettable digital experiences for brands that dare to stand out.
            </p>
            <div className="footer-socials">
              <a href="https://www.instagram.com/flashlab.creative" target="_blank" rel="noopener">
                <i className="ri-instagram-fill"></i>
              </a>
              <a href="https://www.facebook.com/flashlab.creative/" target="_blank" rel="noopener">
                <i className="ri-facebook-fill"></i>
              </a>
              <a href="https://www.linkedin.com/company/flashlabcreative" target="_blank" rel="noopener">
                <i className="ri-linkedin-fill"></i>
              </a>
              <a href="https://twitter.com/theflashlab" target="_blank" rel="noopener">
                <i className="ri-twitter-x-fill"></i>
              </a>
              <a href="https://www.youtube.com/channel/UCuFtcVt_Yp9CZ82UG6pm-pg" target="_blank" rel="noopener">
                <i className="ri-youtube-fill"></i>
              </a>
            </div>
          </div>

          <div className="hide-on-mobile">
            <h4 className="footer-head">Navigation</h4>
            <ul className="footer-list">
              <li>
                <a href="index.html" className="nav-active"><i className="ri-arrow-right-s-line"></i>Home</a>
              </li>
              <li>
                <a href="about.html"><i className="ri-arrow-right-s-line"></i>About</a>
              </li>
              <li>
                <Link to="/services"><i className="ri-arrow-right-s-line"></i>Services</Link>
              </li>
              <li>
                <a href="portfolio.html"><i className="ri-arrow-right-s-line"></i>Portfolio</a>
              </li>
              <li>
                <Link to="/clients"><i className="ri-arrow-right-s-line"></i>Clients</Link>
              </li>
              {/* <li><a href="case-studies.html"><i className="ri-arrow-right-s-line"></i>Case Studies</a></li> */}
              <li>
                <Link to="/team"><i className="ri-arrow-right-s-line"></i>Teams</Link>
              </li>
              <li>
                <a href="career.html"><i className="ri-arrow-right-s-line"></i>Career</a>
              </li>
              <li>
                <Link to="/connect"><i className="ri-arrow-right-s-line"></i>Connect</Link>
              </li>
            </ul>
          </div>

          <div className="hide-on-mobile">
            <h4 className="footer-head">Services</h4>
            <ul className="footer-list">
              <li>
                <Link to="/services/outdoor-print-ads"><i className="ri-arrow-right-s-line"></i>Outdoor &amp; Print</Link>
              </li>
              <li>
                <Link to="/services/digital-advertising"><i className="ri-arrow-right-s-line"></i>Digital Advertising</Link>
              </li>
              <li>
                <a href="html/services/seo-sem-marketing.html"><i className="ri-arrow-right-s-line"></i>SEO / SEM</a>
              </li>
              <li>
                <Link to="/services/social-media-management"><i className="ri-arrow-right-s-line"></i>Social Media</Link>
              </li>
              <li>
                <Link to="/services/product-design-strategies"><i className="ri-arrow-right-s-line"></i>Product Design</Link>
              </li>
              <li>
                <Link to="/services/web-app-development"><i className="ri-arrow-right-s-line"></i>Web &amp; App Dev</Link>
              </li>
              <li>
                <Link to="/services/ecommerce"><i className="ri-arrow-right-s-line"></i>E-Commerce</Link>
              </li>
            </ul>
          </div>

          <div className="hide-on-mobile">
            <h4 className="footer-head">Join Us</h4>
            <ul className="footer-list">
              <li>
                <a href="career.html#open-positions" data-open-role="intern" onClick={() => setOpenRole("intern")}>
                  <i className="ri-arrow-right-s-line"></i>Intern
                </a>
              </li>
              <li>
                <a href="career.html#open-positions" data-open-role="seo-expert" onClick={() => setOpenRole("seo-expert")}>
                  <i className="ri-arrow-right-s-line"></i>SEO Expert
                </a>
              </li>
              <li>
                <a href="career.html#open-positions" data-open-role="social-media-manager" onClick={() => setOpenRole("social-media-manager")}>
                  <i className="ri-arrow-right-s-line"></i>Social Media Mgr
                </a>
              </li>
              <li>
                <a href="career.html#open-positions" data-open-role="graphic-designer" onClick={() => setOpenRole("graphic-designer")}>
                  <i className="ri-arrow-right-s-line"></i>Graphic Designer
                </a>
              </li>
              <li>
                <a href="career.html#open-positions" data-open-role="web-developer" onClick={() => setOpenRole("web-developer")}>
                  <i className="ri-arrow-right-s-line"></i>Web Developer
                </a>
              </li>
              <li>
                <a href="career.html#open-positions" data-open-role="animation-designer" onClick={() => setOpenRole("animation-designer")}>
                  <i className="ri-arrow-right-s-line"></i>Animation Designer
                </a>
              </li>
              <li>
                <a href="career.html#open-positions" data-open-role="app-developer" onClick={() => setOpenRole("app-developer")}>
                  <i className="ri-arrow-right-s-line"></i>App Developer
                </a>
              </li>
            </ul>
          </div>

          <div className="hide-on-mobile">
            <h4 className="footer-head">Service Links</h4>
            <ul className="footer-list">
              <li>
                <a href="#"><i className="ri-arrow-right-s-line"></i>Team Blogs</a>
              </li>
              <li>
                <a href="https://parashootstudio.com" target="_blank" rel="noopener">
                  <i className="ri-arrow-right-s-line"></i>Production
                </a>
              </li>
              <li>
                <a href="https://backstagexchange.com" target="_blank" rel="noopener">
                  <i className="ri-arrow-right-s-line"></i>Event Management
                </a>
              </li>
              <li>
                <a href="#"><i className="ri-arrow-right-s-line"></i>FNB Marketing</a>
              </li>
              <li>
                <a href="https://stromenightlife.com" target="_blank" rel="noopener">
                  <i className="ri-arrow-right-s-line"></i>Strobe Nightlife
                </a>
              </li>
              <li>
                <a href="https://www.cybercreative.in" target="_blank" rel="noopener">
                  <i className="ri-arrow-right-s-line"></i>Web Development &amp; IoT
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-head">Contact</h4>
            <div className="footer-contact">
              <p>
                <i className="ri-map-pin-2-fill"></i>
                <a href="https://www.google.com/maps/search/Flashlab+Creative+Margao+Goa" target="_blank" rel="noopener">
                  G26 Vikrant Complex,<br />Margao, Goa, India
                </a>
              </p>
              <p>
                <i className="ri-phone-fill"></i>
                <a href="tel:+919923580023">+91 99235 80023</a>
              </p>
              <p>
                <i className="ri-mail-fill"></i>
                <a href="mailto:contact@flashlabcreative.com">contact@flashlabcreative.com</a>
              </p>
              <p>
                <i className="ri-time-fill"></i>
                <span>Mon &ndash; Sat: 9am &ndash; 6pm IST</span>
              </p>
              <Link to="/connect" className="footer-cta">
                Start a Project <i className="ri-arrow-right-line"></i>
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            Copyright &copy; 2026 <a href="index.html" className="flashlab-link">Flashlab Creative</a>
          </p>
          <p className="footer-credit">
            Website Crafted by{" "}
            <a href="https://cybercreative.in/" target="_blank" rel="noopener" className="cyber-link">
              Cyber Creative
            </a>
          </p>
        </div>
      </footer>

      {/* BACK TO TOP */}
      <button
        className={`back-top${backTopActive ? " active" : ""}`}
        id="backTop"
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        <i className="ri-arrow-up-line"></i>
      </button>
    </>
  );
}
