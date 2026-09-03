import { useEffect, useState } from "react";
import "./InfluencerSignup.css";

export default function InfluencerSignup() {
  const [modalOpen, setModalOpen] = useState(false);

  function openModal(e) {
    if (e) e.preventDefault();
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
  }

  // Close on Escape — same behavior as the original inline <script>
  useEffect(() => {
    function handleKeydown(e) {
      if (e.key === "Escape") closeModal();
    }
    document.addEventListener("keydown", handleKeydown);
    return () => document.removeEventListener("keydown", handleKeydown);
  }, []);

  // Mirror the original script's body.classList.add/remove('modal-open')
  useEffect(() => {
    document.body.classList.toggle("modal-open", modalOpen);
    return () => document.body.classList.remove("modal-open");
  }, [modalOpen]);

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
    <div className="influencer-signup-page">
      {/* PAGE HERO */}
      <section className="page-hero" style={{ paddingTop: "220px" }}>
        <div className="wrap hero-inner">
          <div className="hero-eyebrow reveal"><span></span>Influencer Programme</div>
          <h1 className="reveal" style={{ transitionDelay: "0.1s" }}>
            Join Our<br /><em>Influencer Network</em>
          </h1>
          <p className="page-hero-sub reveal" style={{ transitionDelay: "0.2s" }}>
            Are you a content creator, food blogger, or lifestyle influencer? Partner with Flashlab Creative and get access to exciting brand collaborations, events, and paid campaigns.
          </p>
        </div>
      </section>

      <div className="marquee-strip">
        <div className="marquee-track">
          <span>BRAND COLLABS</span>
          <span>FOOD BLOGGERS</span>
          <span>EVENT INVITES</span>
          <span>PAID CAMPAIGNS</span>
          <span>LIFESTYLE CREATORS</span>
          <span>TRAVEL INFLUENCERS</span>
          <span>CONTENT CREATION</span>
          <span>SOCIAL GROWTH</span>
        </div>
      </div>

      {/* ABOUT THE PROGRAMME */}
      <section className="section">
        <div className="wrap">
          <div className="overview-split">
            <div className="overview-img-wrap reveal">
              <img className="overview-img-main" src="/images/Influence.jpeg" alt="Influencer" />
              <div className="img-badge">
                <strong>100+</strong>
                <span>Creators</span>
              </div>
            </div>
            <div className="overview-content reveal" style={{ transitionDelay: "0.15s" }}>
              <div className="sec-eyebrow"><span></span>About the Programme</div>
              <h2 className="sec-heading" style={{ marginBottom: "20px" }}>
                Create Content,<br /><em>Get Paid</em>
              </h2>
              <p>Flashlab Creative manages 350+ brands across Goa and India. We're constantly looking for authentic content creators to help us tell their stories. Whether you're a micro-influencer with 1K followers or a macro creator with 100K+, we have campaigns that match your niche.</p>
              <p>From restaurant reviews and hotel stays to product launches and event coverage join our network and get matched with brands that align with your content and audience.</p>
              <a href="#" className="btn-primary open-signup-btn" onClick={openModal}>
                Sign Up Now <i className="ri-arrow-right-up-line"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHO CAN APPLY */}
      <section className="section section-alt">
        <div className="wrap" style={{ marginBottom: "48px" }}>
          <div className="centered reveal">
            <div className="sec-eyebrow"><span></span>Creator Categories</div>
            <h2 className="sec-heading">Who Can <em>Apply</em></h2>
          </div>
        </div>

        <div className="wrap">
          <div className="design-grid departments-grid reveal">
            <div className="design-card">
              <div className="design-card-icon">
                <i className="ri-restaurant-2-line"></i>
              </div>
              <h4>Food Bloggers</h4>
              <p>Review restaurants, cafes, and F&amp;B brands across Goa. Create reels, stories, and posts that make people hungry.</p>
            </div>

            <div className="design-card">
              <div className="design-card-icon">
                <i className="ri-compass-3-line"></i>
              </div>
              <h4>Travel Creators</h4>
              <p>Showcase hotels, resorts, and travel experiences. Create stunning visual content that inspires wanderlust.</p>
            </div>

            <div className="design-card">
              <div className="design-card-icon">
                <i className="ri-shirt-line"></i>
              </div>
              <h4>Lifestyle Influencers</h4>
              <p>Share fashion, beauty, wellness, and lifestyle content. Partner with brands that match your personal aesthetic.</p>
            </div>

            <div className="design-card">
              <div className="design-card-icon">
                <i className="ri-music-2-line"></i>
              </div>
              <h4>Entertainment &amp; Events</h4>
              <p>Cover live events, concerts, nightlife, and launches. Bring the energy and excitement to your audience in real time.</p>
            </div>

            <div className="design-card">
              <div className="design-card-icon">
                <i className="ri-seedling-line"></i>
              </div>
              <h4>Micro &amp; Nano Creators</h4>
              <p>Even with 1K&ndash;10K followers, your authentic voice matters. We value engagement and quality over follower count.</p>
            </div>

            <div className="design-card">
              <div className="design-card-icon">
                <i className="ri-video-chat-line"></i>
              </div>
              <h4>Video Creators</h4>
              <p>YouTube, Instagram Reels, or short-form specialists. Create engaging video content for brand campaigns and launches.</p>
            </div>

            <div className="design-card">
              <div className="design-card-icon">
                <i className="ri-heart-pulse-line"></i>
              </div>
              <h4>Fitness &amp; Wellness Creators</h4>
              <p>Create content around fitness, wellness, sports, self-care, nutrition, and healthy living. Connect with brands that naturally fit your lifestyle and audience.</p>
            </div>

            <div className="design-card">
              <div className="design-card-icon">
                <i className="ri-camera-line"></i>
              </div>
              <h4>UGC Creators</h4>
              <p>Great content matters even without a huge following. Create authentic photos and videos for brands to use across their social media, websites, and digital campaigns.</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="section">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: "48px" }}>
            <div className="sec-eyebrow"><span></span>Creator Benefits</div>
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
                Paid Collaborations
              </h4>
              <p style={{ fontSize: "0.86rem", color: "var(--text2)", lineHeight: "1.68" }}>
                Get paid for your content. We offer competitive rates based on your reach, engagement, and content quality. No free work we value creators.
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
                <i className="ri-gift-line"></i>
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
                Free Experiences
              </h4>
              <p style={{ fontSize: "0.86rem", color: "var(--text2)", lineHeight: "1.68" }}>
                Complimentary dining, hotel stays, product samples, and exclusive event access. Experience brands first-hand before you create content.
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
                <i className="ri-line-chart-line"></i>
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
                Grow Your Brand
              </h4>
              <p style={{ fontSize: "0.86rem", color: "var(--text2)", lineHeight: "1.68" }}>
                Get featured on brand pages, cross-promoted across our network, and build long-term relationships with Goa's top businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="contact-band">
        <h2>Ready to <em>Create Together?</em></h2>
        <p>Drop us your Instagram handle and a brief intro. We'll get back to you within 48 hours.</p>
        <a href="#" className="btn-dark open-signup-btn" onClick={openModal}>
          Sign Up Now <i className="ri-arrow-right-up-line"></i>
        </a>
      </div>

      {/* SIGN UP MODAL — hidden by default, opened by any .open-signup-btn */}
      <div
        className={"modal-overlay" + (modalOpen ? " active" : "")}
        id="signupModalOverlay"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="signupModalTitle">
          <button type="button" className="modal-close" id="signupModalClose" aria-label="Close" onClick={closeModal}>
            &times;
          </button>

          <div className="centered" style={{ marginBottom: "32px" }}>
            <div className="sec-eyebrow"><span></span>Apply Now</div>
            <h2 className="sec-heading" id="signupModalTitle">Influencer <em>Sign Up</em></h2>
            <p className="sec-sub">Fill in your details below and our team will get back to you within 48 hours.</p>
          </div>

          {/* TODO: this form has no backend yet. Point the action="" at a
              form service (Formspree, Netlify Forms, Google Forms, your
              own endpoint, etc.) before going live, or it won't send
              anywhere. */}
          <form className="signup-form" id="influencerForm" action="#" method="POST">
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="fullName">Full Name *</label>
                <input type="text" id="fullName" name="fullName" required placeholder="Your full name" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input type="email" id="email" name="email" required placeholder="you@example.com" />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone / WhatsApp *</label>
                <input type="tel" id="phone" name="phone" required placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input type="text" id="city" name="city" required placeholder="e.g. Margao, Goa" />
              </div>
              <div className="form-group">
                <label htmlFor="instagram">Instagram Handle *</label>
                <input type="text" id="instagram" name="instagram" required placeholder="@yourhandle" />
              </div>
              <div className="form-group">
                <label htmlFor="followers">Follower Count *</label>
                <select id="followers" name="followers" required defaultValue="">
                  <option value="" disabled>Select range</option>
                  <option value="1k-10k">1K &ndash; 10K</option>
                  <option value="10k-50k">10K &ndash; 50K</option>
                  <option value="50k-100k">50K &ndash; 100K</option>
                  <option value="100k+">100K+</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="category">Content Category *</label>
                <select id="category" name="category" required defaultValue="">
                  <option value="" disabled>Select your niche</option>
                  <option value="food">Food Blogger</option>
                  <option value="travel">Travel Creator</option>
                  <option value="lifestyle">Lifestyle Influencer</option>
                  <option value="entertainment">Entertainment &amp; Events</option>
                  <option value="micro">Micro &amp; Nano Creator</option>
                  <option value="video">Video Creator</option>
                  <option value="fitness">Fitness &amp; Wellness Creator</option>
                  <option value="ugc">UGC Creator</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="portfolio">Portfolio / Best Reel Link</label>
                <input type="url" id="portfolio" name="portfolio" placeholder="https://instagram.com/reel/..." />
              </div>
              <div className="form-group form-group-full">
                <label htmlFor="message">Tell Us About Yourself</label>
                <textarea id="message" name="message" rows="4" placeholder="A short intro about your content style and audience..."></textarea>
              </div>
            </div>
            <button type="submit" className="btn-primary">
              Submit Application <i className="ri-arrow-right-up-line"></i>
            </button>
            <p className="form-note">By submitting, you agree to be contacted by Flashlab Creative regarding collaboration opportunities.</p>
          </form>
        </div>
      </div>
    </div>
  );
}
