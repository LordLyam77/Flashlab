import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Intership.css";

export default function Internship() {
  function handleOpenRole() {
    sessionStorage.setItem("openRole", "intern");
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
    <div className="internship-page">
      {/* PAGE HERO */}
      <section className="page-hero" style={{ paddingTop: "220px" }}>
        <div className="wrap hero-inner">
          <div className="hero-eyebrow reveal"><span></span>Internship Programme</div>
          <h1 className="reveal" style={{ transitionDelay: "0.1s" }}>
            Kickstart Your<br /><em>Creative Career</em>
          </h1>
          <p className="page-hero-sub reveal" style={{ transitionDelay: "0.2s" }}>
            Our internship programme is designed to help you learn by doing through real projects, real clients and hands-on industry experience.
          </p>
        </div>
      </section>

      <div className="marquee-strip">
        <div className="marquee-track">
          <span>LEARN BY DOING</span>
          <span>REAL PROJECTS</span>
          <span>MENTORSHIP</span>
          <span>CERTIFICATE</span>
          <span>LIVE CAMPAIGNS</span>
          <span>PORTFOLIO BUILDING</span>
          <span>CREATIVE GROWTH</span>
          <span>TEAM CULTURE</span>
        </div>
      </div>

      {/* PROGRAMME OVERVIEW */}
      <section className="section">
        <div className="wrap">
          <div className="overview-split">
            <div className="overview-img-wrap reveal">
              <img
                className="overview-img-main"
                src="/images/Not Your Typical Internship.png"
                alt="Internship at Flashlab Creative"
              />
              <div className="img-badge">
                <strong>3-6</strong>
                <span>Months</span>
              </div>
            </div>
            <div className="overview-content reveal" style={{ transitionDelay: "0.15s" }}>
              <div className="sec-eyebrow"><span></span>Programme Overview</div>
              <h2 className="sec-heading" style={{ marginBottom: "20px" }}>
                Not Your Typical<br /><em>Internship</em>
              </h2>
              <p>
                At Flashlab Creative, interns don't fetch coffee or do busywork. From day one, you'll be embedded in a live team working on real client campaigns designing, coding, strategizing, and creating alongside our senior professionals.
              </p>
              <p>
                Our 3 to 6 month programme gives you hands-on experience, direct mentorship from industry veterans, and a portfolio you can actually be proud of.<br />
                Top performers get fast-tracked to full-time roles.
              </p>
              <Link
                to="/careers"
                data-open-role="intern"
                className="btn-primary"
                onClick={handleOpenRole}
              >
                Apply for Internship <i className="ri-arrow-right-up-line"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU'LL LEARN */}
      <section className="section section-alt">
        <div className="wrap" style={{ marginBottom: "48px" }}>
          <div className="centered reveal">
            <div className="sec-eyebrow"><span></span>Areas of Learning</div>
            <h2 className="sec-heading">What You'll <em>Learn</em></h2>
          </div>
        </div>
        <div className="wrap">
          <div className="design-grid reveal">
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-brush-line"></i></div>
              <h4>Graphic Design</h4>
              <p>Assist in creating visuals for social media, branding, print, and digital campaigns using Adobe Creative Suite.</p>
            </div>
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-video-line"></i></div>
              <h4>Video &amp; Animation</h4>
              <p>Support the production team with editing, motion graphics, reel creation, and content production workflows.</p>
            </div>
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-code-s-slash-line"></i></div>
              <h4>Web Development</h4>
              <p>Contribute to web projects, landing pages, and app builds under the guidance of our senior development team.</p>
            </div>
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-instagram-line"></i></div>
              <h4>Social Media</h4>
              <p>Help manage client social accounts, plan content calendars, write captions, and analyse engagement metrics.</p>
            </div>
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-search-line"></i></div>
              <h4>SEO &amp; Marketing</h4>
              <p>Learn keyword research, on-page optimisation, Google Analytics, and reporting tasks alongside our growth team.</p>
            </div>
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-camera-line"></i></div>
              <h4>Photography &amp; Production</h4>
              <p>Join shoots, learn the production process, assist with behind-the-scenes tasks, and build your creative eye.</p>
            </div>
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-line-chart-line"></i></div>
              <h4>Performance Marketing</h4>
              <p>Learn the basics of Google and Meta Ads, from setting up campaigns to understanding results and optimisation.</p>
            </div>
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-camera-3-line"></i></div>
              <h4>Videography</h4>
              <p>Get behind the camera and learn framing, lighting, shooting and creating engaging video content.</p>
            </div>
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-layout-4-line"></i></div>
              <h4>UI/UX Design</h4>
              <p>Explore how thoughtful design and user experience come together to create better digital products.</p>
            </div>
            <div className="design-card">
              <div className="design-card-icon"><i className="ri-lightbulb-line"></i></div>
              <h4>Branding &amp; Creative Strategy</h4>
              <p>Learn how ideas turn into campaigns, from understanding a brand to developing concepts that make an impact.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PERKS */}
      <section className="section">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: "48px" }}>
            <div className="sec-eyebrow"><span></span>Intern Benefits</div>
            <h2 className="sec-heading">What You <em>Get</em></h2>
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
                <i className="ri-medal-line"></i>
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
                Certificate &amp; LOR
              </h4>
              <p style={{ fontSize: "0.86rem", color: "var(--text2)", lineHeight: "1.68" }}>
                Receive a professional Certificate of Completion and a personalised Letter of Recommendation upon successfully finishing the programme.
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
                <i className="ri-money-rupee-circle-line"></i>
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
                Stipend
              </h4>
              <p style={{ fontSize: "0.86rem", color: "var(--text2)", lineHeight: "1.68" }}>
                Compensation based on your skillset, department, and performance. We believe good work deserves fair recognition from day one.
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
                <i className="ri-rocket-line"></i>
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
                Fast-Track to Full Time
              </h4>
              <p style={{ fontSize: "0.86rem", color: "var(--text2)", lineHeight: "1.68" }}>
                Top-performing interns are offered full-time positions. Many of our current team members started exactly where you are now.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT BAND */}
      <div className="contact-band">
        <h2>Ready to <em>Start Learning?</em></h2>
        <p>Apply now and begin your creative journey with one of Goa's most exciting agencies.</p>
        <Link
          to="/careers"
          data-open-role="intern"
          className="btn-dark"
          onClick={handleOpenRole}
        >
          Apply for Internship <i className="ri-arrow-right-up-line"></i>
        </Link>
      </div>
    </div>
  );
}
