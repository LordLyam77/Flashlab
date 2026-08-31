import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./JoinFullTime.css";

export default function JoinFullTime() {
  function handleOpenRole(e) {
    sessionStorage.setItem("openRole", e.currentTarget.dataset.openRole);
  }

  // SCROLL REVEAL — same IntersectionObserver behavior as main.js
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // MARQUEE — same seamless infinite-loop clone/measure behavior as main.js
  useEffect(() => {
    document.querySelectorAll(".marquee-track, .marquee-track-outer").forEach((track) => {
      if (track.dataset.marqueeCloned) return;
      const originals = Array.from(track.children);
      if (!originals.length) return;

      originals.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
      });
      track.dataset.marqueeCloned = "true";

      requestAnimationFrame(() => {
        const items = track.children;
        const half = originals.length;
        if (items.length < half * 2) return;
        const offset = Math.round(
          items[half].getBoundingClientRect().left - items[0].getBoundingClientRect().left
        );
        if (offset > 0) {
          track.style.setProperty("--tw", "-" + offset + "px");
          track.style.animationDuration = Math.round(offset / 80) + "s";
        }
      });
    });
  }, []);

  return (
    <div className="join-fulltime-page">
      {/* PAGE HERO */}
      <section className="page-hero" style={{ paddingTop: "220px" }}>
        <div className="wrap hero-inner">
          <div className="hero-eyebrow reveal"><span></span>Full-Time Careers</div>
          <h1 className="reveal" style={{ transitionDelay: "0.1s" }}>
            Join The Lab<br /><em>Full Time</em>
          </h1>
          <p className="page-hero-sub reveal" style={{ transitionDelay: "0.2s" }}>
            Build your career at Goa's most dynamic creative agency. Work on real brands, real campaigns, and real challenges every single day.
          </p>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-strip">
        <div className="marquee-track">
          <span>GRAPHIC DESIGN</span>
          <span>WEB DEVELOPMENT</span>
          <span>SOCIAL MEDIA</span>
          <span>ANIMATION</span>
          <span>SEO &amp; GROWTH</span>
          <span>PHOTOGRAPHY</span>
          <span>VIDEO PRODUCTION</span>
          <span>BRAND STRATEGY</span>
          <span>APP DEVELOPMENT</span>
          <span>DIGITAL MARKETING</span>
        </div>
      </div>

      {/* WHY JOIN FULL TIME */}
      <section className="section">
        <div className="wrap">
          <div className="overview-split">
            <div className="overview-img-wrap reveal">
              <img
                className="overview-img-main"
                src="/images/groupwork.png"
                alt="Team collaboration at Flashlab Creative"
              />
              <div className="img-badge">
                <strong>10+</strong>
                <span>Years Strong</span>
              </div>
            </div>
            <div className="overview-content reveal" style={{ transitionDelay: "0.15s" }}>
              <div className="sec-eyebrow"><span></span>Why Join Full Time</div>
              <h2 className="sec-heading" style={{ marginBottom: "20px" }}>
                More Than a Job,<br /><em>A Creative Home</em>
              </h2>
              <p>At Flashlab Creative, full-time roles aren't just seats to fill they're creative partnerships. You'll work alongside some of Goa's sharpest designers, developers, and strategists on campaigns that shape real brands and real businesses.</p>
              <p>Every team member gets ownership of projects from day one, direct access to founders, and the freedom to push creative boundaries. If you're looking for a place where your work actually matters, this is it.</p>
              <Link to="/careers" className="btn-primary">
                View Open Positions <i className="ri-arrow-down-line"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* OPEN DEPARTMENTS */}
      <section className="section section-alt">
        <div className="wrap" style={{ marginBottom: "48px" }}>
          <div className="centered reveal">
            <div className="sec-eyebrow"><span></span>Departments Hiring</div>
            <h2 className="sec-heading">Find Your <em>Department</em></h2>
          </div>
        </div>
        <div className="wrap">
          <div className="design-grid departments-grid reveal">
            <Link
              to="/careers"
              data-open-role="graphic-designer"
              className="design-card"
              style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}
              onClick={handleOpenRole}
            >
              <div className="design-card-icon"><i className="ri-brush-line"></i></div>
              <h4>Graphic Design</h4>
              <p>Create bold visuals for print, digital, and outdoor campaigns. Brand identities, social creatives, and everything in between.</p>
            </Link>
            <Link
              to="/careers"
              data-open-role="animation-designer"
              className="design-card"
              style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}
              onClick={handleOpenRole}
            >
              <div className="design-card-icon"><i className="ri-video-line"></i></div>
              <h4>Animation &amp; Motion</h4>
              <p>Bring static concepts to life with motion graphics, 2D/3D animation, video editing, and reel production.</p>
            </Link>
            <Link
              to="/careers"
              data-open-role="social-media-manager"
              className="design-card"
              style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}
              onClick={handleOpenRole}
            >
              <div className="design-card-icon"><i className="ri-share-circle-line"></i></div>
              <h4>Social Media</h4>
              <p>Manage client social accounts, plan content calendars, write captions, and drive real engagement and growth.</p>
            </Link>
            <Link
              to="/careers"
              data-open-role="web-developer"
              className="design-card"
              style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}
              onClick={handleOpenRole}
            >
              <div className="design-card-icon"><i className="ri-code-box-line"></i></div>
              <h4>Web Development</h4>
              <p>Build responsive websites, landing pages, and web applications using modern frontend and backend technologies.</p>
            </Link>
            <Link
              to="/careers"
              data-open-role="seo-expert"
              className="design-card"
              style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}
              onClick={handleOpenRole}
            >
              <div className="design-card-icon"><i className="ri-search-eye-line"></i></div>
              <h4>SEO &amp; Growth</h4>
              <p>Drive organic visibility through keyword strategy, on-page optimisation, technical SEO, and performance reporting.</p>
            </Link>
            <Link
              to="/careers"
              data-open-role="app-developer"
              className="design-card"
              style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}
              onClick={handleOpenRole}
            >
              <div className="design-card-icon"><i className="ri-smartphone-line"></i></div>
              <h4>App Development</h4>
              <p>Design and develop mobile applications for iOS and Android from concept and wireframes to launch and maintenance.</p>
            </Link>
            <Link
              to="/careers"
              data-open-role="app-developer"
              className="design-card"
              style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}
              onClick={handleOpenRole}
            >
              <div className="design-card-icon"><i className="ri-camera-lens-line"></i></div>
              <h4>PHOTOGRAPHY & VIDEOGRAPHY</h4>
              <p>Plan and produce brand-focused photo and video content across products, people, spaces, events, and campaigns.</p>
            </Link>
            <Link
              to="/careers"
              data-open-role="app-developer"
              className="design-card"
              style={{ textDecoration: "none", color: "inherit", cursor: "pointer" }}
              onClick={handleOpenRole}
            >
              <div className="design-card-icon"><i className="ri-film-line"></i></div>
              <h4>VIDEO EDITING</h4>
              <p>Shape raw footage into compelling final edits through pacing, sound, colour, transitions, and platform-ready storytelling.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* WHAT WE LOOK FOR */}
      <section className="section">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: "48px" }}>
            <div className="sec-eyebrow"><span></span>What We Value</div>
            <h2 className="sec-heading">What We <em>Look For</em></h2>
          </div>
          <div className="why-grid reveal">
            <div className="why-block">
              <div className="why-block-icon">
                <i className="ri-heart-pulse-line"></i>
              </div>
              <h4>Passion Over Pedigree</h4>
              <p>We value attitude and hunger to learn over fancy degrees. If you're passionate about creative work and willing to put in the effort, you're already ahead.</p>
            </div>
            <div className="why-block">
              <div className="why-block-icon">
                <i className="ri-lightbulb-flash-line"></i>
              </div>
              <h4>Creative Thinking</h4>
              <p>We need people who think differently. Whether you're a designer, developer, or marketer we want bold ideas and fresh perspectives.</p>
            </div>
            <div className="why-block">
              <div className="why-block-icon">
                <i className="ri-team-line"></i>
              </div>
              <h4>Team-First Mindset</h4>
              <p>Great work happens in collaboration. We look for people who lift others up, communicate openly, and celebrate wins together.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT BAND */}
      <div className="contact-band">
        <h2>Ready to Join <em>The Lab?</em></h2>
        <p>Explore our current openings and apply directly. We review every application personally.</p>
        <Link to="/careers" className="btn-dark">
          View Open Positions <i className="ri-arrow-right-up-line"></i>
        </Link>
      </div>
    </div>
  );
}
