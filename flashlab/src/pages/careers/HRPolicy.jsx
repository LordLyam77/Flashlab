import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./HRPolicy.css";

export default function HRPolicy() {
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
    <div className="hr-policy-page">
      {/* PAGE HERO */}
      <section className="page-hero" style={{ paddingTop: "220px" }}>
        <div className="wrap hero-inner">
          <div className="hero-eyebrow reveal"><span></span>Workplace Standards</div>
          <h1 className="reveal" style={{ transitionDelay: "0.1s" }}>
            Our HR<br /><em>Policy</em>
          </h1>
          <p className="page-hero-sub reveal" style={{ transitionDelay: "0.2s" }}>
            Transparency, fairness, and respect form the foundation of everything we do at Flashlab Creative. Here's what you can expect as part of our team.
          </p>
        </div>
      </section>

      <div className="marquee-strip">
        <div className="marquee-track">
          <span>TRANSPARENCY</span>
          <span>FAIR COMPENSATION</span>
          <span>EQUAL OPPORTUNITY</span>
          <span>GROWTH CULTURE</span>
          <span>WORK-LIFE BALANCE</span>
          <span>TEAM RESPECT</span>
          <span>INCLUSIVE WORKPLACE</span>
          <span>MERIT-BASED</span>
        </div>
      </div>

      {/* POLICIES GRID */}
      <section className="section">
        <div className="wrap" style={{ marginBottom: "48px" }}>
          <div className="centered reveal">
            <div className="sec-eyebrow"><span></span>Our Policies</div>
            <h2 className="sec-heading">Standards We <em>Live By</em></h2>
          </div>
        </div>
        <div className="wrap">
          <div className="design-grid reveal">
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-time-line"></i></div>
              <h4>Working Hours</h4>
              <p>Monday to Saturday, 9:00 AM to 6:00 PM IST. We believe in focused, productive work during office hours so you can enjoy your evenings and Sundays fully.</p>
            </div>
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-calendar-check-line"></i></div>
              <h4>Leave Policy</h4>
              <p>Paid casual leaves, sick leaves, and all public holidays observed. We understand life happens and ensure our team has the flexibility they need.</p>
            </div>
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-shield-user-line"></i></div>
              <h4>Code of Conduct</h4>
              <p>Professional behaviour, mutual respect, and inclusion are non-negotiable. We maintain a zero-tolerance policy towards harassment, discrimination, and toxicity.</p>
            </div>
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-money-rupee-circle-line"></i></div>
              <h4>Compensation</h4>
              <p>Salaries are structured around your skillset, creativity, mindset, and experience. We offer competitive pay with clear structures no guesswork involved.</p>
            </div>
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-bar-chart-grouped-line"></i></div>
              <h4>Growth &amp; Reviews</h4>
              <p>Quarterly performance reviews with honest, constructive feedback. Promotions and raises are merit-based hard work and results always get recognised here.</p>
            </div>
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-heart-3-line"></i></div>
              <h4>Equal Opportunity</h4>
              <p>We are an equal opportunity employer. Hiring, promotions, and all decisions are based on merit, skill, and attitude never on gender, background, or identity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ADDITIONAL DETAILS */}
      <section className="section section-alt">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: "48px" }}>
            <div className="sec-eyebrow"><span></span>Workplace Culture</div>
            <h2 className="sec-heading">Beyond <em>The Policies</em></h2>
          </div>
          <div className="benefits-grid reveal">
            <div className="benefit-card">
              <div
                style={{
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
                }}
              >
                <i className="ri-chat-smile-3-line"></i>
              </div>
              <h4
                style={{
                  fontFamily: "'Bebas Neue',sans-serif",
                  fontSize: "1.15rem",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  color: "var(--text)",
                  marginBottom: "10px",
                }}
              >
                Open Communication
              </h4>
              <p style={{ fontSize: "0.86rem", color: "var(--text2)", lineHeight: "1.68" }}>
                Direct access to leadership. Ideas and concerns are heard through regular team meetings, 1-on-1 check-ins, and an always-open-door culture.
              </p>
            </div>
            <div className="benefit-card">
              <div
                style={{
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
                }}
              >
                <i className="ri-cake-3-line"></i>
              </div>
              <h4
                style={{
                  fontFamily: "'Bebas Neue',sans-serif",
                  fontSize: "1.15rem",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  color: "var(--text)",
                  marginBottom: "10px",
                }}
              >
                Team Events &amp; Celebrations
              </h4>
              <p style={{ fontSize: "0.86rem", color: "var(--text2)", lineHeight: "1.68" }}>
                Regular outings, birthday celebrations, festival parties, and team-building activities throughout the year. Work hard, celebrate harder.
              </p>
            </div>
            <div className="benefit-card">
              <div
                style={{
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
                }}
              >
                <i className="ri-book-open-line"></i>
              </div>
              <h4
                style={{
                  fontFamily: "'Bebas Neue',sans-serif",
                  fontSize: "1.15rem",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  color: "var(--text)",
                  marginBottom: "10px",
                }}
              >
                Learning &amp; Development
              </h4>
              <p style={{ fontSize: "0.86rem", color: "var(--text2)", lineHeight: "1.68" }}>
                We invest in your growth through workshops, skill-sharing sessions, and access to premium tools and resources for continuous professional development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT BAND */}
      <div className="contact-band">
        <h2>Have Questions About <em>Our Policies?</em></h2>
        <p>Reach out to us anytime. We're happy to clarify anything before you join the team.</p>
        <Link to="/connect" className="btn-dark">Contact Us <i className="ri-arrow-right-up-line"></i></Link>
      </div>
    </div>
  );
}
