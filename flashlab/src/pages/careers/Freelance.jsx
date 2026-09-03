import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Freelance.css";

const ROLES = [
  {
    icon: "ri-brush-line",
    title: "Graphic Designers",
    desc: "Freelance designers who can deliver brand-quality visuals for social media, print, packaging, and digital campaigns.",
  },
  {
    icon: "ri-code-s-slash-line",
    title: "Web Developers",
    desc: "Frontend and backend developers for website builds, landing pages, e-commerce platforms, and custom web applications.",
  },
  {
    icon: "ri-film-line",
    title: "Video Editors",
    desc: "Skilled editors for reels, brand films, ad campaigns, and long-form content with clean transitions and engaging pacing.",
  },
  {
    icon: "ri-quill-pen-line",
    title: "Copywriters",
    desc: "Creative writers for ad copy, website content, blog posts, social media captions, and brand storytelling.",
  },
  {
    icon: "ri-camera-line",
    title: "Photographers",
    desc: "Product, food, portrait, and event photographers for on-location and studio-based shoots across Goa and beyond.",
  },
  {
    icon: "ri-magic-line",
    title: "Motion Designers",
    desc: "After Effects and Cinema 4D specialists for motion graphics, animated logos, explainer videos, and brand animations.",
  },
];

const BENEFITS = [
  {
    icon: "ri-time-line",
    title: "Flexible Schedule",
    desc: "Work when you're most productive. We care about results, not clocked hours. Manage your own time around project deadlines.",
  },
  {
    icon: "ri-palette-line",
    title: "Diverse Projects",
    desc: "Work across industries- hospitality, tech, F&B, real estate, fashion, and more. Every project is a chance to expand your portfolio.",
  },
  {
    icon: "ri-money-rupee-circle-line",
    title: "Competitive Pay",
    desc: "Fair, transparent pricing for every project. Timely payments and clear scope no surprises, no chasing invoices.",
  },
];

const benefitIconStyle = {
  width: "42px",
  height: "42px",
  borderRadius: "10px",
  background: "rgba(168,232,50,0.12)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "1.3rem",
  color: "var(--green)",
  marginBottom: "16px",
};

const benefitHeadingStyle = {
  fontFamily: "'Bebas Neue',sans-serif",
  fontSize: "1.15rem",
  letterSpacing: "1px",
  textTransform: "uppercase",
  color: "var(--text)",
  marginBottom: "10px",
};

const benefitTextStyle = {
  fontSize: "0.86rem",
  color: "var(--text2)",
  lineHeight: "1.68",
};

export default function Freelance() {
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
    <div className="freelance-page">
      {/* PAGE HERO */}
      <section className="page-hero" style={{ paddingTop: "220px" }}>
        <div className="wrap hero-inner">
          <div className="hero-eyebrow reveal"><span></span>Freelance Collaboration</div>
          <h1 className="reveal" style={{ transitionDelay: "0.1s" }}>
            Freelance<br /><em>With Us</em>
          </h1>
          <p className="page-hero-sub reveal" style={{ transitionDelay: "0.2s" }}>
            Love creative freedom? Work with Flashlab Creative on exciting project-based assignments from anywhere, on your own terms.
          </p>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-strip">
        <div className="marquee-track">
          <span>FLEXIBLE HOURS</span>
          <span>PROJECT-BASED</span>
          <span>REMOTE-FRIENDLY</span>
          <span>COMPETITIVE PAY</span>
          <span>DIVERSE PROJECTS</span>
          <span>CREATIVE FREEDOM</span>
          <span>WORK YOUR WAY</span>
          <span>TOP BRANDS</span>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="wrap">
          <div className="overview-split">
            <div className="overview-img-wrap reveal">
              <img
                className="overview-img-main"
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
                alt="Freelance collaboration"
              />
              <div className="img-badge">
                <strong>50+</strong>
                <span>Freelancers</span>
              </div>
            </div>
            <div className="overview-content reveal" style={{ transitionDelay: "0.15s" }}>
              <div className="sec-eyebrow"><span></span>How It Works</div>
              <h2 className="sec-heading" style={{ marginBottom: "20px" }}>
                Project-Based<br /><em>Collaboration</em>
              </h2>
              <p>We work with a growing network of talented freelancers who bring specialised skills to specific projects. Whether it's a one-time branding job or an ongoing content partnership, you'll collaborate directly with our creative team on real client work.</p>
              <p>No long-term lock-ins. No office commute. Just great work, fair pay, and the freedom to build your own schedule around projects that excite you.</p>
              <Link to="/connect" className="btn-primary">
                Get In Touch <i className="ri-arrow-right-up-line"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE NEED */}
      <section className="section section-alt">
        <div className="wrap" style={{ marginBottom: "48px" }}>
          <div className="centered reveal">
            <div className="sec-eyebrow"><span></span>Roles We Need</div>
            <h2 className="sec-heading">Who We're <em>Looking For</em></h2>
          </div>
        </div>
        <div className="wrap">
          <div className="design-grid reveal">
            {ROLES.map((role) => (
              <div className="design-card" key={role.title}>
                <div className="design-card-icon"><i className={role.icon}></i></div>
                <h4>{role.title}</h4>
                <p>{role.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: "48px" }}>
            <div className="sec-eyebrow"><span></span>Why Freelance With Us</div>
            <h2 className="sec-heading">The <em>Benefits</em></h2>
          </div>
          <div className="benefits-grid reveal">
            {BENEFITS.map((benefit) => (
              <div className="benefit-card" key={benefit.title}>
                <div style={benefitIconStyle}>
                  <i className={benefit.icon}></i>
                </div>
                <h4 style={benefitHeadingStyle}>{benefit.title}</h4>
                <p style={benefitTextStyle}>{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT BAND */}
      <div className="contact-band">
        <h2>Ready to <em>Collaborate?</em></h2>
        <p>Send us your portfolio and tell us what you do best. We'll match you with projects that fit your skills.</p>
        <Link to="/connect" className="btn-dark">
          Get In Touch <i className="ri-arrow-right-up-line"></i>
        </Link>
      </div>
    </div>
  );
}
