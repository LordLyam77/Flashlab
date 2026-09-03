import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './WebAppDevelopment.css';

/* ============================================================
   STATIC DATA — transcribed from html/services/web-app-development.html
   ============================================================ */

const MARQUEE_ITEMS = [
  'Custom Websites',
  'Web Applications',
  'iOS & Android Apps',
  'E-Commerce Stores',
  'UI / UX Design',
  'CMS Integration',
  'Performance Optimisation',
  'Ongoing Support',
  'Responsive Design',
  'API Development',
];

const DESIGN_CARDS = [
  {
    icon: 'ri-window-line',
    title: 'Custom Websites',
    desc: 'Fully bespoke, responsive websites designed around your brand and built to perform across all devices.',
  },
  {
    icon: 'ri-apps-line',
    title: 'Web Applications',
    desc: 'Powerful, scalable web apps with custom logic dashboards, portals, booking systems, and more.',
  },
  {
    icon: 'ri-smartphone-line',
    title: 'iOS & Android Apps',
    desc: 'Native and cross-platform mobile apps built to engage your users and grow your business on mobile.',
  },
  {
    icon: 'ri-store-2-line',
    title: 'E-Commerce Stores',
    desc: 'Conversion-focused online stores with seamless checkout, product management, and payment integration.',
  },
  {
    icon: 'ri-layout-line',
    title: 'UI / UX Design',
    desc: 'Intuitive, user-centric interfaces crafted from wireframes through to polished, pixel-perfect designs.',
  },
  {
    icon: 'ri-article-line',
    title: 'CMS Integration',
    desc: 'WordPress, Webflow, or headless CMS solutions so your team can manage content without a developer.',
  },
  {
    icon: 'ri-speed-line',
    title: 'Performance & SEO',
    desc: 'Core Web Vitals optimisation, clean code structure, and technical SEO built in from day one.',
  },
  {
    icon: 'ri-customer-service-2-line',
    title: 'Ongoing Support',
    desc: 'Maintenance packages, performance monitoring, and priority support so your site stays at its best.',
  },
];

const WORK_IMAGES = [
  {
    src: '/images/internship page.jpg',
    fallback: null,
    alt: 'Design Process',
    caption: 'Our Development Team',
  },
  {
    src: '/images/webapp.jpeg',
    fallback: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80',
    alt: 'Design Process',
    caption: 'From Wireframe to Final Build',
  },
];

const DIFFERENTIATOR_CARDS = [
  {
    icon: 'ri-lightbulb-line',
    title: 'Creative Agency Mindset',
    desc: "Unlike generic development agencies, Flashlab Creative brings a creative agency mindset to every build. We don't just write code we think about your brand, your users, and your goals at every step.",
  },
  {
    icon: 'ri-eye-line',
    title: 'Transparent & Collaborative',
    desc: "Our process is transparent and collaborative. You're involved from the first wireframe all the way to launch day always knowing what's being built, why, and when it will be ready.",
  },
  {
    icon: 'ri-rocket-line',
    title: 'Crafted to Perform',
    desc: 'Every screen and interaction is carefully crafted so your users get an experience that feels effortless and keeps them coming back combining technical skill with creative thinking.',
  },
];

const FAQS = [
  {
    q: 'What services does Flashlab Creative offer in web and app development?',
    a: 'We build custom websites, mobile apps for iOS and Android, e-commerce stores, and web applications. Every project is designed and developed from scratch tailored to your brand and goals.',
  },
  {
    q: 'Will my website be mobile friendly?',
    a: 'Absolutely. Every website we build is fully responsive meaning it looks and works perfectly on mobile phones, tablets, and desktops. We test across all screen sizes before handing anything over.',
  },
  {
    q: 'How long does it take to build a website?',
    a: 'A standard website typically takes 2 to 4 weeks from the first briefing to launch. More complex projects like e-commerce platforms can take 6 to 10 weeks. We always give you a clear timeline before we start.',
  },
  {
    q: 'Do you provide support after the website goes live?',
    a: 'Yes. We offer ongoing maintenance and support packages after launch. We handle updates, fix any issues, optimise performance, and help you grow the site over time. You are never left on your own after handover.',
  },
];

export default function WebAppDevelopment() {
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

  /* Mirrors the original inline onerror="this.src='...unsplash...'" fallback. */
  const handleImgError = (fallback) => (e) => {
    if (fallback && e.currentTarget.src !== fallback) {
      e.currentTarget.src = fallback;
    }
  };

  return (
    <>
      {/* --------------------------------------
           PAGE HERO
      -------------------------------------- */}
      <section className="page-hero" style={{ paddingTop: '220px' }}>
        <div className="wrap hero-inner">
          <div className="hero-eyebrow reveal"><span></span>Service Detail</div>
          <h1 className="reveal" style={{ transitionDelay: '0.1s' }}>Web &amp; <em>App</em><br />Development</h1>
          <p className="page-hero-sub reveal" style={{ transitionDelay: '0.2s' }}>
            We build websites and digital experiences that look good, work smoothly and make sense for the
            people using them. From simple business websites to custom digital platforms,
            we focus on both design and functionality.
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
                src="/images/grouptable.jpg"
                alt="Web & App Development"
              />
              <div className="img-badge">
                <strong>15+</strong>
                <span>Years Exp.</span>
              </div>
            </div>
            <div className="overview-content reveal" style={{ transitionDelay: '0.15s' }}>
              <div className="sec-eyebrow"><span></span>Service Overview</div>
              <h2 className="sec-heading" style={{ marginBottom: '20px' }}>Built to<br /><em>Convert</em> &amp; Grow</h2>
              <p>At Flashlab Creative, we design and build powerful digital products that help businesses grow online.
                Whether you need a brand-new website, a custom web application, or a mobile app for iOS and Android, our
                team of developers and designers work together to deliver solutions that are fast, modern, and built to
                convert visitors into customers.</p>
              <p>We combine smart strategy with clean code to bring your vision to life on time and on budget. Every
                project we take on gets the same level of attention, craftsmanship, and dedication because we believe
                great digital products are what separate good businesses from great ones.</p>
              <Link to="/connect" className="btn-primary">Start a Project <i className="ri-arrow-right-up-line"></i></Link>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           WHAT WE BUILD
      -------------------------------------- */}
      <section className="section section-alt">
        <div className="wrap" style={{ marginBottom: '48px' }}>
          <div className="centered reveal">
            <div className="sec-eyebrow"><span></span>What We Build</div>
            <h2 className="sec-heading">Every Platform, <em>Covered</em></h2>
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
            <h2 className="sec-heading">What Makes Us <em>Different</em></h2>
          </div>

          {/* Two images side by side */}
          <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '56px' }}
            className="reveal"
          >
            {WORK_IMAGES.map((img) => (
              <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '4px', height: '500px' }} key={img.caption}>
                <img
                  src={img.src}
                  alt={img.alt}
                  onError={handleImgError(img.fallback)}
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

          {/* Three differentiator cards */}
          <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}
            className="reveal"
          >
            {DIFFERENTIATOR_CARDS.map((card) => (
              <div
                style={{ padding: '32px 28px', background: 'var(--bg2)', borderRadius: '4px', borderTop: '3px solid var(--green)' }}
                key={card.title}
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
                  <i className={card.icon}></i>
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
                  {card.title}
                </h4>
                <p style={{ fontSize: '0.86rem', color: 'var(--text2)', lineHeight: 1.68 }}>{card.desc}</p>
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
            <p className="sec-sub">Got questions about our web and app development services? Here are the ones we get asked the
              most.</p>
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
        <h2>Ready to Build Something <em>Great?</em></h2>
        <p>Let's create a digital product that works as hard as your business does.</p>
        <Link to="/connect" className="btn-dark">Start a Project <i className="ri-arrow-right-up-line"></i></Link>
      </div>
    </>
  );
}
