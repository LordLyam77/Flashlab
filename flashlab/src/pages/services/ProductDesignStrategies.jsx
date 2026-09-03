import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './ProductDesignStrategies.css';

/* ============================================================
   STATIC DATA — transcribed from html/services/product-design-strategies.html
   ============================================================ */

const MARQUEE_ITEMS = [
  'UX Research',
  'Wireframing',
  'UI Design',
  'Prototyping',
  'Design Systems',
  'Product Strategy',
  'User Testing',
  'Brand Identity',
  'Product Roadmaps',
  'Interaction Design',
];

const DESIGN_CARDS = [
  {
    icon: 'ri-user-search-line',
    title: 'UX Research',
    desc: 'User research and insights that uncover real needs, behaviors, and pain points to create experiences that truly connect.',
  },
  {
    icon: 'ri-layout-masonry-line',
    title: 'Wireframing & Prototyping',
    desc: 'Clear wireframes and interactive prototypes that bring ideas to life and validate experiences before development.',
  },
  {
    icon: 'ri-palette-line',
    title: 'UI & Visual Design',
    desc: 'Visually engaging interfaces crafted with thoughtful layouts, strong aesthetics, and seamless user interactions.',
  },
  {
    icon: 'ri-dashboard-3-line',
    title: 'Design Systems',
    desc: 'Scalable design systems that maintain consistency, streamline workflows, and create cohesive digital experiences.',
  },
  {
    icon: 'ri-compass-3-line',
    title: 'Product Strategy',
    desc: 'Research-driven product strategies that align business goals, user needs, and opportunities for meaningful growth.',
  },
  {
    icon: 'ri-road-map-line',
    title: 'Product Roadmaps',
    desc: 'Clear, actionable roadmaps that turn product vision into structured priorities, milestones, and measurable progress.',
  },
  {
    icon: 'ri-test-tube-line',
    title: 'Usability Testing',
    desc: 'Real-user testing that uncovers usability issues, validates design decisions, and helps create smoother experiences.',
  },
  {
    icon: 'ri-refresh-line',
    title: 'Product Redesign',
    desc: 'Thoughtful redesigns that improve usability, refresh visual identity, and transform existing products into better experiences.',
  },
];

const PILLARS = [
  {
    icon: 'ri-eye-line',
    title: 'Real User Research',
    desc: 'We conduct interviews, usability testing, competitor analysis, and persona development to ensure every design decision is grounded in real user needs and behaviours not assumptions.',
  },
  {
    icon: 'ri-git-pull-request-line',
    title: 'Developer-Ready Delivery',
    desc: 'You receive fully documented, developer-ready design files, a complete design system, interactive prototypes, and a clear product roadmap everything your development team needs to build with confidence.',
  },
  {
    icon: 'ri-refresh-line',
    title: 'Redesigns Welcome',
    desc: "We regularly work with businesses to audit, rethink, and redesign existing digital products. Whether your product has usability issues, feels outdated, or simply isn't converting we identify the problems and design a better solution.",
  },
];

const FAQS = [
  {
    q: 'What is product design and strategy?',
    a: 'Product design and strategy is the process of defining what a digital product should do, who it is for, and how it should look and work. It combines user research, business thinking, and design expertise to create products that are both useful and commercially successful.',
  },
  {
    q: 'Can you redesign an existing product?',
    a: "Yes. We regularly work with businesses to audit, rethink, and redesign existing digital products. Whether your product has usability issues, feels outdated, or simply isn't converting we can identify the problems and design a better solution.",
  },
  {
    q: 'Do you conduct user research?',
    a: 'Yes. User research is a core part of our process. We conduct interviews, usability testing, competitor analysis, and persona development to ensure every design decision is grounded in real user needs and behaviours.',
  },
  {
    q: 'What do we receive at the end of the project?',
    a: 'You receive fully documented, developer-ready design files, a complete design system, interactive prototypes, and a clear product roadmap everything your development team needs to build with confidence.',
  },
  {
    q: 'Do you work with clients outside Goa?',
    a: 'Absolutely. While we are proudly based in Margao, Goa, we work with clients across India and internationally. Our digital-first process means geography is never a barrier everything from brief to final delivery happens seamlessly online.',
  },
];

export default function ProductDesignStrategies() {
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
     IMAGE FALLBACK — mirrors the original inline onerror handlers
     that swap a broken local image for an Unsplash placeholder.
     ------------------------------------------------------------ */
  const handleImgError = (fallback) => (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallback;
  };

  return (
    <>
      {/* --------------------------------------
           PAGE HERO
      -------------------------------------- */}
      <section className="page-hero" style={{ paddingTop: '220px' }}>
        <div className="wrap hero-inner">
          <div className="hero-eyebrow reveal">
            <span></span>Service Detail
          </div>
          <h1 className="reveal" style={{ transitionDelay: '0.1s' }}>
            Product
            <br />
            <em>Design</em> Strategies
          </h1>
          <p className="page-hero-sub reveal" style={{ transitionDelay: '0.2s' }}>
            Good products start with a good idea. We help shape that idea into something people
            actually want to use from understanding the audience to working on the product,
            positioning and overall strategy.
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
                src="/images/Website-Product Design & Stratergy page (2).jpg.jpeg"
                alt="Product Design & Strategies"
              />
              <div className="img-badge">
                <strong>15+</strong>
                <span>Years Exp.</span>
              </div>
            </div>
            <div className="overview-content reveal" style={{ transitionDelay: '0.15s' }}>
              <div className="sec-eyebrow">
                <span></span>Service Overview
              </div>
              <h2 className="sec-heading" style={{ marginBottom: '20px' }}>
                Great Products,
                <br />
                <em>By Design</em>
              </h2>
              <p>
                At Flashlab Creative, great products don't happen by accident they are the result
                of deep thinking, smart strategy, and meticulous design. Our product design and
                strategy team works with startups, scale-ups, and established businesses to define
                what to build, why to build it, and exactly how it should look and feel.
              </p>
              <p>
                From the very first discovery session through to a fully tested, launch-ready
                product, we are with you every step of the way. Whether you are launching something
                brand new or redesigning an existing product, we bring clarity, creativity, and
                strategic direction to every project we take on.
              </p>
              <Link to="/connect" className="btn-primary">
                Start a Project <i className="ri-arrow-right-up-line"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           WHAT WE DO GRID
      -------------------------------------- */}
      <section className="section section-alt">
        <div className="wrap" style={{ marginBottom: '48px' }}>
          <div className="centered reveal">
            <div className="sec-eyebrow">
              <span></span>What We Do
            </div>
            <h2 className="sec-heading">
              Every Stage of Design, <em>Covered</em>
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
           WHAT MAKES US DIFFERENT + DUAL IMAGE BLOCKS
      -------------------------------------- */}
      <section className="section">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: '56px' }}>
            <div className="sec-eyebrow">
              <span></span>What Makes Us Different
            </div>
            <h2 className="sec-heading" style={{ maxWidth: '700px' }}>
              Strategy First,
              <br />
              <em>Design</em> Second
            </h2>
            <p className="sec-sub">
              Unlike agencies that jump straight into design, Flashlab Creative always starts with
              strategy. We dig deep into your users, your market, and your business goals before a
              single pixel is placed. The result is a product that not only looks exceptional but
              solves real problems, retains users, and drives long-term growth designed with
              intention from the ground up.
            </p>
          </div>

          {/* Image block 1 */}
          <div className="dual-split reveal">
            <img
              src="/images/Website-Strategy led from day one.jpg.jpeg"
              alt="Strategy-led product design"
              onError={handleImgError(
                'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=700&q=80'
              )}
            />
            <div className="dual-split-content">
              <h3>
                Strategy-Led
                <br />
                <em>From Day One</em>
              </h3>
              <p>
                Every product we design starts with a clear strategy mapping out user journeys,
                defining key features, and aligning every decision with your business goals before
                a single screen is designed. This means fewer revisions, faster launches, and
                products that actually perform.
              </p>
            </div>
          </div>

          {/* Image block 2 */}
          <div className="dual-split reveal" style={{ direction: 'rtl' }}>
            <img
              src="/images/Website-Pixel Perfect Interfaces.jpg.jpeg"
              alt="Pixel-perfect UI design"
              style={{ direction: 'ltr' }}
              onError={handleImgError(
                'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=700&q=80'
              )}
            />
            <div className="dual-split-content" style={{ direction: 'ltr' }}>
              <h3>
                Pixel-Perfect
                <br />
                <em>Interfaces</em>
              </h3>
              <p>
                From wireframe to pixel-perfect UI, we craft interfaces that are as beautiful as
                they are functional designed to delight users, reduce friction, and keep them
                coming back. Every component, colour, and interaction is considered, tested, and
                refined before delivery.
              </p>
            </div>
          </div>

          {/* Three content pillars */}
          <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '32px' }}
            className="reveal"
          >
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                style={{
                  padding: '32px 28px',
                  background: 'var(--bg2)',
                  borderRadius: '4px',
                  borderTop: '3px solid var(--green)',
                }}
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
                  <i className={pillar.icon}></i>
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
                  {pillar.title}
                </h4>
                <p style={{ fontSize: '0.86rem', color: 'var(--text2)', lineHeight: 1.68 }}>
                  {pillar.desc}
                </p>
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
            <div className="sec-eyebrow">
              <span></span>Got Questions?
            </div>
            <h2 className="sec-heading">
              Frequently Asked <em>Questions</em>
            </h2>
            <p className="sec-sub">
              Here are the questions we get asked most about our Product Design &amp; Strategies
              service.
            </p>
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
          Ready to Build Something
          <br />
          <em>Remarkable?</em>
        </h2>
        <p>Let's design a product your users will love and your business will grow from.</p>
        <Link to="/connect" className="btn-dark">
          Start a Project <i className="ri-arrow-right-up-line"></i>
        </Link>
      </div>
    </>
  );
}
