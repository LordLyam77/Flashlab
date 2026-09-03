import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './DigitalAdvertising.css';

/* ============================================================
   STATIC DATA — transcribed from html/services/digital-advertising.html
   ============================================================ */

const MARQUEE_ITEMS = [
  'YouTube Campaigns',
  'LinkedIn Ads',
  'Display Ads',
  'Retargeting',
  'Performance Max',
  'Lead Generation',
  'Brand Awareness',
  'Ad Creative Production',
  'Google Ads',
  'Meta Advertising',
];

const DESIGN_CARDS = [
  {
    icon: 'ri-google-line',
    title: 'Google Search Ads',
    desc: "Capture high-intent buyers at the exact moment they're searching for your product or service.",
  },
  {
    icon: 'ri-facebook-circle-line',
    title: 'Meta Advertising',
    desc: 'Scroll-stopping creatives on Facebook & Instagram designed to drive awareness, leads, and sales.',
  },
  {
    icon: 'ri-youtube-line',
    title: 'YouTube Campaigns',
    desc: 'Video ads that tell your story and convert viewers into customers at every stage of the funnel.',
  },
  {
    icon: 'ri-linkedin-box-line',
    title: 'LinkedIn Ads',
    desc: 'B2B campaigns targeting decision-makers and professionals with precision audience segmentation.',
  },
  {
    icon: 'ri-layout-grid-line',
    title: 'Display & Programmatic',
    desc: 'Brand-building display campaigns that reach your audience across millions of websites and apps.',
  },
  {
    icon: 'ri-repeat-line',
    title: 'Retargeting Campaigns',
    desc: 'Re-engage warm audiences and previous visitors to bring them back and convert at lower cost.',
  },
  {
    icon: 'ri-artboard-line',
    title: 'Ad Creative Production',
    desc: 'Our in-house creatives produce all visuals, videos, and campaign copy to ensure consistency, quality, and smooth execution across every project.',
  },
  {
    icon: 'ri-bar-chart-2-line',
    title: 'Performance Reporting',
    desc: 'Transparent, easy-to-understand reports that give you clear insights into campaign performance, results, and growth.',
  },
];

const WORK_IMAGES = [
  {
    src: '/images/Website-Google Ads Campaign.jpg.jpeg',
    alt: 'Google Ads Campaign',
    caption: 'Google Ads Campaign',
  },
  {
    src: '/images/meta.jpeg',
    alt: 'Social Media Advertising',
    caption: 'Social Media & Advertising',
  },
];

const WORK_FEATURES = [
  {
    icon: 'ri-eye-line',
    title: 'Creatives That Convert',
    desc: 'From thumb-stopping creatives to compelling ad copy, we produce scroll-halting content designed to capture attention instantly and drive your audience to take action.',
  },
  {
    icon: 'ri-bar-chart-line',
    title: 'Optimised Every Day',
    desc: 'We monitor and optimise every campaign in real time analysing performance data daily to ensure your budget is always working as hard as possible and delivering measurable results.',
  },
  {
    icon: 'ri-shake-hands-line',
    title: 'Hands-On Approach',
    desc: 'Unlike generic media buyers who set campaigns and forget them, Flashlab Creative combines creative excellence with sharp analytical thinking always testing, always optimising for your best possible return.',
  },
];

const FAQS = [
  {
    q: 'Which platforms do you run ads on?',
    a: 'We run campaigns across Google, Meta (Facebook & Instagram), YouTube and LinkedIn. We recommend the right mix of platforms based on your audience, goals, and budget.',
  },
  {
    q: 'How much budget do I need to get started?',
    a: "We work with a range of budgets. We'll always recommend a realistic starting budget based on your industry and goals, and scale up as results come in. You stay in full control of your spend at all times.",
  },
  {
    q: 'Do you design the ad creatives as well?',
    a: 'Yes. Our in-house creative team produces all ad visuals, videos, and copy so you get a fully joined-up service from strategy and creative all the way through to campaign management and reporting.',
  },
  {
    q: 'How do you measure success?',
    a: 'We track the metrics that actually matter to your business leads, sales, cost per acquisition, and return on ad spend. You receive clear, jargon-free reports so you always know exactly how your campaigns are performing.',
  },
];

export default function DigitalAdvertising() {
  /* ------------------------------------------------------------
     SCROLL REVEAL — mirrors main.js's IntersectionObserver over
     .reveal elements on this page.
     ------------------------------------------------------------ */
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    targets.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* ------------------------------------------------------------
     MARQUEE — seamless infinite loop (clone once, measure width)
     mirrors main.js's shared marquee-track handler.
     ------------------------------------------------------------ */
  const marqueeTrackRef = useRef(null);
  useEffect(() => {
    const track = marqueeTrackRef.current;
    if (!track) return;
    const originals = Array.from(track.children);
    if (!originals.length) return;
    originals.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
    requestAnimationFrame(() => {
      const items = track.children;
      const half = originals.length;
      if (items.length < half * 2) return;
      const offset = Math.round(
        items[half].getBoundingClientRect().left - items[0].getBoundingClientRect().left
      );
      if (offset > 0) {
        track.style.setProperty('--tw', '-' + offset + 'px');
        track.style.animationDuration = Math.round(offset / 80) + 's';
      }
    });
  }, []);

  /* ------------------------------------------------------------
     FAQ ACCORDION — mirrors js/pages/services.js: only one
     item open at a time, clicking the open item closes it.
     ------------------------------------------------------------ */
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (i) => setOpenFaq((prev) => (prev === i ? null : i));

  /* ------------------------------------------------------------
     WORK IMAGE HOVER — mirrors the original inline
     onmouseover/onmouseout scale(1.06) effect.
     ------------------------------------------------------------ */
  const handleImgEnter = (e) => {
    e.currentTarget.style.transform = 'scale(1.06)';
  };
  const handleImgLeave = (e) => {
    e.currentTarget.style.transform = 'scale(1)';
  };

  return (
    <div className="digital-advertising-page">
      {/* --------------------------------------
           PAGE HERO
      -------------------------------------- */}
      <section className="page-hero" style={{ paddingTop: '220px' }}>
        <div className="wrap hero-inner">
          <div className="hero-eyebrow reveal" style={{ color: 'var(--green)' }}>
            <span></span>Service Detail
          </div>
          <h1 className="reveal" style={{ transitionDelay: '0.1s' }}>
            DIGITAL
            <br />
            <span style={{ color: 'var(--orange)', fontStyle: 'normal' }}>ADVERTISING</span>
          </h1>
          <p className="page-hero-sub reveal" style={{ transitionDelay: '0.2s' }}>
            We put your brand in front of the right people at the right time. From Meta and
            Google Ads to campaign planning and optimisation, we create ads that are built to get
            attention and drive action.
          </p>
        </div>
      </section>

      {/* --------------------------------------
           MARQUEE
      -------------------------------------- */}
      <div className="marquee-strip">
        <div className="marquee-track" id="marqueeTrack" ref={marqueeTrackRef}>
          {MARQUEE_ITEMS.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      {/* --------------------------------------
           SERVICE OVERVIEW
      -------------------------------------- */}
      <section className="section">
        <div className="wrap">
          <div className="overview-split">
            <div className="overview-img-wrap reveal">
              <img
                className="overview-img-main"
                src="/images/Website-Campaigns that drive real results.jpg.jpeg"
                alt="Digital Advertising"
              />
              <div className="img-badge">
                <strong>15+</strong>
                <span>Years Exp.</span>
              </div>
            </div>
            <div className="overview-content reveal" style={{ transitionDelay: '0.15s' }}>
              <div className="sec-eyebrow" style={{ color: 'var(--green)' }}>
                <span></span>Service Overview
              </div>
              <h2 className="sec-heading" style={{ marginBottom: '20px' }}>
                CAMPAIGNS THAT DRIVE
                <br />
                <span style={{ color: 'var(--orange)' }}>REAL</span> RESULTS
              </h2>
              <p>
                At FlashLab Creative, we develop powerful digital advertising campaigns focused on
                visibility, engagement, and measurable business results. From Google ads that
                reach ready-to-convert customers to impactful social creatives on Meta and
                YouTube, we manage every stage of the campaign with a strategic and data-driven
                approach.
              </p>
              <p>
                We build data-driven campaigns tailored to your objectives, continuously
                optimising performance to maximize leads, conversions, engagement, and brand
                reach.
              </p>
              <Link to="/connect" className="btn-primary">
                Start a Project <i className="ri-arrow-right-up-line"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           WHAT WE DO — every channel, covered
      -------------------------------------- */}
      <section className="section section-alt">
        <div className="wrap" style={{ marginBottom: '48px' }}>
          <div className="centered reveal">
            <div className="sec-eyebrow" style={{ color: 'var(--green)' }}>
              <span></span>Platforms &amp; Services
            </div>
            <h2 className="sec-heading">
              EVERY CHANNEL, <span style={{ color: 'var(--orange)', fontStyle: 'normal' }}>COVERED</span>
            </h2>
          </div>
        </div>
        <div className="wrap">
          <div className="design-grid reveal">
            {DESIGN_CARDS.map((card) => (
              <div className="design-card" key={card.title}>
                <div className="design-card-icon">
                  <i className={card.icon}></i>
                </div>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------
           WHAT MAKES US DIFFERENT
      -------------------------------------- */}
      <section className="section">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: '48px' }}>
            <div className="sec-eyebrow" style={{ color: 'var(--green)' }}>
              <span></span>Our Work
            </div>
            <h2 className="sec-heading">
              CAMPAIGNS THAT
              <br />
              <span style={{ color: 'var(--orange)', fontStyle: 'normal' }}>PERFORM</span> IN THE REAL WORLD
            </h2>
          </div>

          {/* Two images side by side */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
              marginBottom: '56px',
            }}
            className="reveal"
          >
            {WORK_IMAGES.map((img) => (
              <div
                style={{ position: 'relative', overflow: 'hidden', borderRadius: '4px', height: '280px' }}
                key={img.caption}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.7s cubic-bezier(0.4,0,0.2,1)',
                  }}
                  onMouseEnter={handleImgEnter}
                  onMouseLeave={handleImgLeave}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(to top, rgba(10,10,15,0.85) 0%, transparent 100%)',
                    padding: '20px 18px 14px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    color: '#a8e832',
                  }}
                >
                  {img.caption}
                </div>
              </div>
            ))}
          </div>

          {/* Three content blocks */}
          <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}
            className="reveal"
          >
            {WORK_FEATURES.map((feature) => (
              <div
                style={{
                  padding: '32px 28px',
                  background: 'var(--bg2)',
                  borderRadius: '4px',
                  borderTop: '3px solid var(--green)',
                }}
                key={feature.title}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    background: 'rgba(168,232,50,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.3rem',
                    color: 'var(--green)',
                    marginBottom: '16px',
                  }}
                >
                  <i className={feature.icon}></i>
                </div>
                <h4
                  style={{
                    fontFamily: "'Bebas Neue',sans-serif",
                    fontSize: '1.15rem',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    color: 'var(--text)',
                    marginBottom: '10px',
                  }}
                >
                  {feature.title}
                </h4>
                <p style={{ fontSize: '0.86rem', color: 'var(--text2)', lineHeight: 1.68 }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------
           FAQ
      -------------------------------------- */}
      <section className="section section-alt" style={{ padding: '72px 0 88px' }}>
        <div className="wrap">
          <div className="centered reveal" style={{ marginBottom: '40px' }}>
            <div className="sec-eyebrow" style={{ color: 'var(--green)' }}>
              <span></span>Got Questions?
            </div>
            <h2 className="sec-heading">
              FREQUENTLY ASKED <span style={{ color: 'var(--orange)', fontStyle: 'normal' }}>QUESTIONS</span>
            </h2>
            <p className="sec-sub">Everything you need to know about our Digital Advertising service.</p>
          </div>
          <div className="faq-list reveal">
            {FAQS.map((faq, i) => (
              <div className={`faq-item${openFaq === i ? ' open' : ''}`} key={faq.q}>
                <button className="faq-q" onClick={() => toggleFaq(i)}>
                  <span>{faq.q}</span>
                  <div className="faq-icon">
                    <i className="ri-add-line"></i>
                  </div>
                </button>
                <div className="faq-a">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------
           CONTACT BAND
      -------------------------------------- */}
      <div className="contact-band">
        <h2>
          READY TO DRIVE <span style={{ color: 'var(--orange)', fontStyle: 'normal' }}>REAL RESULTS?</span>
        </h2>
        <p>Let's build digital advertising campaigns that deliver measurable growth for your business.</p>
        <Link to="/connect" className="btn-dark">
          Start a Project <i className="ri-arrow-right-up-line"></i>
        </Link>
      </div>
    </div>
  );
}
