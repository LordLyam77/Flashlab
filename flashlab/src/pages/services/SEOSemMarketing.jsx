import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './SEOSemMarketing.css';

/* ============================================================
   STATIC DATA — transcribed from html/services/seo-sem-marketing.html
   ============================================================ */

const MARQUEE_ITEMS = [
  'Technical SEO',
  'Google Ads',
  'Keyword Research',
  'Local SEO',
  'Link Building',
  'Content Strategy',
  'Google Shopping',
  'Performance Max',
  'On-Page Optimisation',
  'Search Visibility',
];

const DESIGN_CARDS = [
  {
    icon: 'ri-search-eye-line',
    title: 'Technical SEO',
    desc: 'Site audits, crawlability fixes, Core Web Vitals, structured data everything under the hood that Google rewards.',
  },
  {
    icon: 'ri-map-2-line',
    title: 'Keyword Research',
    desc: 'Deep competitive research to find the exact terms your ideal customers use at every stage of the buying journey.',
  },
  {
    icon: 'ri-pages-line',
    title: 'On-Page Optimisation',
    desc: 'Title tags, meta descriptions, heading structures, internal linking every page optimised to rank and convert.',
  },
  {
    icon: 'ri-link-m',
    title: 'Link Building',
    desc: 'Authoritative backlink acquisition through genuine digital PR and relationship outreach, not spammy shortcuts.',
  },
  {
    icon: 'ri-article-line',
    title: 'SEO Content Writing',
    desc: 'Fully optimised blog posts, landing pages, and web copy written for both search engines and real human readers.',
  },
  {
    icon: 'ri-map-pin-2-line',
    title: 'Local SEO',
    desc: 'Google Business Profile optimisation, local citations, reviews, and location content dominating your target area.',
  },
  {
    icon: 'ri-google-line',
    title: 'Google Ads (SEM)',
    desc: 'Search, Shopping, and Performance Max campaigns that capture high-intent buyers and deliver measurable ROI.',
  },
  {
    icon: 'ri-line-chart-line',
    title: 'Reporting & Analytics',
    desc: 'Clear, jargon-free reports focused on the metrics that matter qualified traffic, leads, and revenue growth.',
  },
];

const WORK_IMAGES = [
  {
    src: '/images/clipboard.png',
    alt: 'Paid Search Campaigns',
    caption: 'Organic Search Strategy',
  },
  {
    src: '/images/Website-Google Ads Campaign.jpg.jpeg',
    alt: 'Paid Search Campaigns',
    caption: 'Paid Search Campaigns',
  },
];

const WORK_FEATURES = [
  {
    icon: 'ri-rocket-line',
    title: 'Built to Rank & Convert',
    desc: "We engineer your search presence from the ground up fixing technical issues, building authoritative backlinks, and crafting content that Google rewards with top rankings and your audience rewards with clicks.",
  },
  {
    icon: 'ri-funds-line',
    title: 'Organic & Paid, United',
    desc: "From organic rankings that build long-term authority to paid campaigns that deliver results from day one we manage both sides of search so your business captures every opportunity at every stage of the buying journey.",
  },
  {
    icon: 'ri-bar-chart-box-line',
    title: 'Data-Backed Decisions',
    desc: "Most SEO agencies hand you reports full of numbers that mean nothing. At Flashlab Creative, every decision is backed by data, tested rigorously, and explained to you in plain English focused on more revenue, not more noise.",
  },
];

const FAQS = [
  {
    q: 'What is the difference between SEO and SEM?',
    a: "SEO (Search Engine Optimisation) is the process of improving your website's organic rankings in search results over time without paying for clicks. SEM (Search Engine Marketing) uses paid ads like Google Ads to appear at the top of search results immediately. The most powerful strategy combines both building long-term organic presence while using paid search to drive instant, targeted traffic.",
  },
  {
    q: 'How long does SEO take to show results?',
    a: 'SEO is a long-term investment. Most websites begin seeing meaningful improvements in rankings and traffic within 3 to 6 months of consistent work. Highly competitive industries may take longer, but the results compound over time unlike paid ads, organic rankings continue delivering traffic without ongoing cost per click.',
  },
  {
    q: 'Do you write the SEO content as well?',
    a: "Yes. Our in-house copywriting team produces fully optimised blog posts, landing pages, and web copy written for both search engines and real human readers. Every piece is researched, strategically structured, and written in your brand's tone of voice.",
  },
  {
    q: 'Do you offer local SEO for specific areas?',
    a: 'Yes. Local SEO is one of our specialities. We optimise your Google Business Profile, build local citations, manage reviews, and create location-specific content ensuring your business dominates search results in your target area and appears prominently on Google Maps.',
  },
];

export default function SEOSemMarketing() {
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
    <div className="seo-sem-marketing-page">
      {/* --------------------------------------
           PAGE HERO
      -------------------------------------- */}
      <section className="page-hero" style={{ paddingTop: '220px' }}>
        <div className="wrap hero-inner">
          <div className="hero-eyebrow reveal"><span></span>Service Detail</div>
          <h1 className="reveal" style={{ transitionDelay: '0.1s' }}>SEO / <em>SEM</em><br />Marketing</h1>
          <p className="page-hero-sub reveal" style={{ transitionDelay: '0.2s' }}>
            Getting found online shouldn't be left to chance. We work on search strategy, keywords,
            content and paid search to help your brand show up when people are actually looking for
            what you offer.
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
                src="/images/seo1.jpg"
                alt="SEO SEM Marketing"
              />
              <div className="img-badge">
                <strong>15+</strong>
                <span>Years Exp.</span>
              </div>
            </div>
            <div className="overview-content reveal" style={{ transitionDelay: '0.15s' }}>
              <div className="sec-eyebrow"><span></span>Service Overview</div>
              <h2 className="sec-heading" style={{ marginBottom: '20px' }}>Complete<br /><em>Search</em> Visibility</h2>
              <p>At Flashlab Creative, we understand that ranking on page one of Google is not luck it is the result of
                consistent strategy, technical precision, and deeply researched content. Our SEO and SEM team combines
                organic search expertise with paid search management to give your business complete search visibility.</p>
              <p>Whether someone is searching for exactly what you sell or simply browsing in your industry, we make sure
                your brand is the first name they see and the first link they click. We don't chase vanity metrics we
                build sustainable search presence that compounds over time and delivers traffic that actually converts into
                real business.</p>
              <Link to="/connect" className="btn-primary">Start a Project <i className="ri-arrow-right-up-line"></i></Link>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           WHAT WE DO
      -------------------------------------- */}
      <section className="section section-alt">
        <div className="wrap" style={{ marginBottom: '48px' }}>
          <div className="centered reveal">
            <div className="sec-eyebrow"><span></span>Our Services</div>
            <h2 className="sec-heading">Every Angle of <em>Search, Covered</em></h2>
          </div>
        </div>
        <div className="wrap">
          <div className="design-grid reveal">
            {DESIGN_CARDS.map((card) => (
              <div className="design-card" key={card.title}>
                <div className="design-card-icon"><i className={card.icon}></i></div>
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
            <div className="sec-eyebrow"><span></span>Our Approach</div>
            <h2 className="sec-heading">Search That<br /><em>Compounds</em> Over Time</h2>
          </div>

          {/* Two images side by side */}
          <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '56px' }}
            className="reveal"
          >
            {WORK_IMAGES.map((img) => (
              <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '4px', height: '280px' }} key={img.caption}>
                <img
                  src={img.src}
                  alt={img.alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s cubic-bezier(0.4,0,0.2,1)' }}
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
                style={{ padding: '32px 28px', background: 'var(--bg2)', borderRadius: '4px', borderTop: '3px solid var(--green)' }}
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
            <div className="sec-eyebrow"><span></span>Got Questions?</div>
            <h2 className="sec-heading">Frequently Asked <em>Questions</em></h2>
            <p className="sec-sub">Everything you need to know about our SEO / SEM Marketing service.</p>
          </div>
          <div className="faq-list reveal">
            {FAQS.map((faq, i) => (
              <div className={`faq-item${openFaq === i ? ' open' : ''}`} key={faq.q}>
                <button className="faq-q" onClick={() => toggleFaq(i)}>
                  <span>{faq.q}</span>
                  <div className="faq-icon"><i className="ri-add-line"></i></div>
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
        <h2>Ready to Own <em>Page One?</em></h2>
        <p>Let's build a search strategy that delivers qualified traffic, leads, and lasting results.</p>
        <Link to="/connect" className="btn-dark">Start a Project <i className="ri-arrow-right-up-line"></i></Link>
      </div>
    </div>
  );
}
