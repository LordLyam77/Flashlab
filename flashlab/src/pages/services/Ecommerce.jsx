import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Ecommerce.css';

/* ============================================================
   STATIC DATA — transcribed from html/services/ecommerce.html
   ============================================================ */

const MARQUEE_ITEMS = [
  'Shopify Stores',
  'WooCommerce',
  'Product Photography',
  'Conversion Optimisation',
  'Payment Integration',
  'Inventory Management',
  'Email Marketing',
  'Performance Ads',
  'SEO for E-Commerce',
  'Analytics & Reporting',
];

const TYPE_CARDS = [
  {
    num: '01',
    title: 'Shopify Development',
    desc: 'Custom Shopify stores built for performance from theme design and product setup to payment gateways, shipping rules, and app integrations tailored to your business model.',
  },
  {
    num: '02',
    title: 'WooCommerce Stores',
    desc: 'Powerful WordPress-based stores with full flexibility. We design, develop, and configure WooCommerce environments that scale with your catalogue and customer base.',
  },
  {
    num: '03',
    title: 'Product Photography',
    desc: 'In-house studio and on-location product photography that makes your inventory look irresistible colour-accurate, high-resolution, and ready for any platform or marketplace.',
  },
  {
    num: '04',
    title: 'Marketplace Integration',
    desc: 'Expand your reach with seamless listings on Amazon, Flipkart, Meesho, and other marketplaces synced inventory, optimised listings, and unified order management.',
  },
  {
    num: '05',
    title: 'Performance Marketing',
    desc: 'Meta Shopping Ads, Google Performance Max, and retargeting campaigns engineered to drive qualified traffic, reduce cart abandonment, and lower your cost-per-acquisition.',
  },
  {
    num: '06',
    title: 'E-Commerce SEO',
    desc: 'Category and product page optimisation, technical SEO audits, schema markup, and content strategies that rank your store on page one and drive sustainable organic revenue.',
  },
];

const DESIGN_CARDS = [
  { icon: 'ri-store-line', title: 'Storefront Design', desc: 'Conversion-focused UI/UX design that guides visitors seamlessly from browsing to checkout.' },
  { icon: 'ri-camera-line', title: 'Product Photography', desc: 'Studio-quality product images and lifestyle shoots that make your catalogue stand out.' },
  { icon: 'ri-shopping-bag-line', title: 'Catalogue Management', desc: 'Organised product listing, categorisation, and inventory sync across all your sales channels.' },
  { icon: 'ri-secure-payment-line', title: 'Payment & Checkout', desc: 'Frictionless payment gateway integration Razorpay, Stripe, PayPal, and UPI support built in.' },
  { icon: 'ri-mail-send-line', title: 'Email & Retention', desc: 'Automated email flows, cart recovery campaigns, and loyalty programs that bring customers back.' },
  { icon: 'ri-bar-chart-2-line', title: 'Analytics & Reporting', desc: 'GA4, Meta Pixel, and custom dashboards giving you full visibility over sales, traffic, and ROAS.' },
  { icon: 'ri-smartphone-line', title: 'Mobile-First Experience', desc: 'Every store we build is optimised for mobile faster load times, tap-friendly UI, and smooth checkout on any device.' },
  { icon: 'ri-truck-line', title: 'Shipping & Logistics', desc: 'Shiprocket, Delhivery, and custom courier integrations with automated order tracking for your customers.' },
];

const WHY_CARDS = [
  { icon: 'ri-funds-line', title: 'Conversion-First Thinking', desc: 'Every design decision layout, copy, CTA placement, colour is made with one goal: turning more visitors into paying customers.' },
  { icon: 'ri-speed-line', title: 'Performance Optimised', desc: 'Our stores are engineered for speed. Fast-loading pages improve SEO rankings, reduce bounce rates, and directly increase conversion rates.' },
  { icon: 'ri-customer-service-2-line', title: 'End-to-End Management', desc: "From store build and product upload to ad campaigns and monthly reporting we manage the full e-commerce operation so you don't have to." },
  { icon: 'ri-camera-3-line', title: 'In-House Content Production', desc: 'Our studio handles product photography, video, and lifestyle content everything your store needs to look premium and convert at scale.' },
  { icon: 'ri-search-eye-line', title: 'Built for Discoverability', desc: 'Every store ships with on-page SEO, schema markup, and a content framework designed to grow your organic traffic month over month.' },
  { icon: 'ri-map-pin-line', title: 'Local Roots, National Scale', desc: 'Based in Goa with clients across India. We understand regional consumer behaviour while building stores capable of serving a national audience.' },
];

const STATS = [
  { value: '500+', label: 'Projects' },
  { value: '350+', label: 'Happy Clients' },
  { value: '40+', label: 'Awards Won' },
  { value: '10yr', label: 'Since 2016' },
];

const FAQS = [
  {
    q: 'What types of print and outdoor ads do you design?',
    a: 'We design billboards, hoardings, bus shelter ads, flyers, brochures, catalogues, roller banners, posters, window graphics, event signage, and newspaper and magazine advertisements.',
  },
  {
    q: 'Can you match our existing brand?',
    a: 'Absolutely. We work from your brand guidelines to ensure every printed piece is fully consistent with your website, social media, and all other marketing materials.',
  },
  {
    q: 'What files do you deliver?',
    a: 'We deliver print-ready PDF files with correct bleed, crop marks, and CMYK colour profiles ready to send straight to any printer or outdoor media supplier worldwide.',
  },
  {
    q: 'How long does it take?',
    a: 'Most print designs are completed within 3 to 5 business days. Larger campaigns or multi-piece projects are typically delivered within 2 weeks. We always agree on a clear timeline before we begin.',
  },
];

const GAP = 20; // matches the 20px gap set in Ecommerce.css .types-grid

export default function Ecommerce() {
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

  /* ------------------------------------------------------------
     OVERVIEW IMAGE FALLBACK — mirrors the original inline onerror
     handler on the overview image.
     ------------------------------------------------------------ */
  const handleOverviewImgError = (e) => {
    e.target.style.background = '#1a1a2e';
    e.target.style.minHeight = '300px';
    e.target.removeAttribute('src');
  };

  /* ------------------------------------------------------------
     E-COMMERCE SERVICE TYPES CAROUSEL — reimplements js/pages/
     ecommerce.js as React state instead of direct DOM manipulation.
     2 cards per view on desktop (>900px), 1 on mobile, with
     wrap-around prev/next buttons, dots, and touch swipe.
     ------------------------------------------------------------ */
  const typesViewportRef = useRef(null);
  const typesTrackRef = useRef(null);
  const [cardsPerView, setCardsPerView] = useState(
    () => (typeof window !== 'undefined' && window.innerWidth > 900 ? 2 : 1)
  );
  const [typesIndex, setTypesIndex] = useState(0);
  const [typesTranslate, setTypesTranslate] = useState(0);
  const maxTypesIndex = Math.max(0, TYPE_CARDS.length - cardsPerView);

  useEffect(() => {
    const onResize = () => setCardsPerView(window.innerWidth > 900 ? 2 : 1);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setTypesIndex((cur) => Math.min(cur, maxTypesIndex));
  }, [maxTypesIndex]);

  useEffect(() => {
    const track = typesTrackRef.current;
    if (!track || !track.children.length) return;
    const cardWidth = track.children[0].getBoundingClientRect().width;
    setTypesTranslate((cardWidth + GAP) * typesIndex);
  }, [typesIndex, cardsPerView]);

  const typesPrev = () => {
    setTypesIndex((cur) => (cur > 0 ? cur - 1 : maxTypesIndex));
  };
  const typesNext = () => {
    setTypesIndex((cur) => (cur < maxTypesIndex ? cur + 1 : 0));
  };

  const touchStartX = useRef(0);
  const handleTypesTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTypesTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setTypesIndex((cur) => (cur < maxTypesIndex ? cur + 1 : cur));
      } else {
        setTypesIndex((cur) => (cur > 0 ? cur - 1 : cur));
      }
    }
  };

  return (
    <>
      {/* --------------------------------------
           PAGE HERO
      -------------------------------------- */}
      <section className="page-hero" style={{ paddingTop: '220px' }}>
        <div className="wrap">
          <div className="hero-eyebrow reveal"><span></span>Service Detail</div>
          <h1 className="reveal" style={{ transitionDelay: '.1s' }}>E-<em>Commerce</em><br />Solutions</h1>
          <p className="page-hero-sub reveal" style={{ transitionDelay: '.2s' }}>
            From setting up your online store to making the buying journey smoother, we help brands build e-commerce experiences that are easy to browse, easy to use and built to convert.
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
           SERVICE OVERVIEW — image + text split
      -------------------------------------- */}
      <section className="section">
        <div className="wrap">
          <div className="overview-split">
            <div className="overview-img-wrap reveal">
              <img
                className="overview-img-main"
                src="/images/ecom.jpg.jpeg"
                alt="E-Commerce Solutions"
                onError={handleOverviewImgError}
              />
              <div className="img-badge">
                <strong>10+</strong>
                <span>Yrs Exp.</span>
              </div>
            </div>
            <div className="overview-content reveal" style={{ transitionDelay: '.15s' }}>
              <div className="sec-eyebrow"><span></span>Service Overview</div>
              <h2 className="sec-heading" style={{ marginBottom: '20px' }}>Your Online Store,<br /><em>Built to Sell</em></h2>
              <p>
                At Flashlab Creative, we believe great advertising doesn't live only on screens. Our outdoor and print design team creates campaigns that demand attention in the real world on roadsides, in shopping centres, at events, and in the hands of your customers. Every piece we produce is strategically designed, brand-consistent, and print-ready to the highest production standards. From a single flyer to a full outdoor campaign, we handle it all delivering print-ready artwork that looks just as stunning in the real world as it does on your screen.
              </p>
              <a href="/connect" className="btn-primary">Start a Project <i className="ri-arrow-right-up-line"></i></a>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           OUR WORK — showcase images + types slider
      -------------------------------------- */}
      <section className="section section-alt">
        <div className="wrap">
          <div className="sec-eyebrow reveal"><span></span>Our Work</div>
          <h2 className="sec-heading reveal" style={{ transitionDelay: '.08s', marginBottom: '40px' }}>Stores That<br /><em>Drive Revenue</em></h2>

          <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '56px' }}
            className="reveal"
          >
            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '4px', height: '500px' }}>
              <img
                src="/images/e2.jpeg"
                alt="Design Process"
                style={{ width: '100%', height: '100%', objectFit: 'contain', transition: 'transform 0.7s cubic-bezier(0.4,0,0.2,1)' }}
                onMouseEnter={handleImgEnter}
                onMouseLeave={handleImgLeave}
              />
            </div>
            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '4px', height: '500px' }}>
              <img
                src="/images/susegad mockup (2).png"
                alt="Design Process"
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s cubic-bezier(0.4,0,0.2,1)' }}
                onMouseEnter={handleImgEnter}
                onMouseLeave={handleImgLeave}
              />
            </div>
          </div>

          {/* E-Commerce service types slider */}
          <div className="types-slider-wrap reveal" style={{ transitionDelay: '.16s' }}>
            <div className="types-slider-viewport" ref={typesViewportRef}>
              <div
                className="types-grid"
                id="typesGrid"
                ref={typesTrackRef}
                style={{ transform: `translateX(-${typesTranslate}px)` }}
                onTouchStart={handleTypesTouchStart}
                onTouchEnd={handleTypesTouchEnd}
              >
                {TYPE_CARDS.map((card) => (
                  <div className="type-card" key={card.num}>
                    <div className="type-num">{card.num}</div>
                    <h4>{card.title}</h4>
                    <p>{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="types-controls">
              <button className="types-btn" id="typesPrev" aria-label="Previous" onClick={typesPrev}>
                <i className="ri-arrow-left-line"></i>
              </button>
              <div className="types-dots" id="typesDots">
                {Array.from({ length: maxTypesIndex + 1 }).map((_, i) => (
                  <button
                    key={i}
                    className={`types-dot${i === typesIndex ? ' active' : ''}`}
                    onClick={() => setTypesIndex(i)}
                    aria-label={`Go to slide ${i + 1}`}
                  ></button>
                ))}
              </div>
              <button className="types-btn" id="typesNext" aria-label="Next" onClick={typesNext}>
                <i className="ri-arrow-right-line"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           WHAT WE COVER — icon grid
      -------------------------------------- */}
      <section className="section">
        <div className="wrap">
          <div className="centered reveal" style={{ marginBottom: '44px' }}>
            <div className="sec-eyebrow"><span></span>What We Cover</div>
            <h2 className="sec-heading">Everything Your Store <em>Needs</em></h2>
          </div>
          <div className="design-grid reveal" style={{ transitionDelay: '.1s' }}>
            {DESIGN_CARDS.map((card) => (
              <div className="design-card" key={card.title}>
                <div className="design-card-icon"><i className={card.icon}></i></div>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="contact-band">
            <Link to="/portfolio" className="btn-dark">Our Portfolio <i className="ri-arrow-right-up-line"></i></Link>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           WHY FLASHLAB CREATIVE — differentiators
      -------------------------------------- */}
      <section className="section section-alt">
        <div className="wrap">
          <div className="centered reveal" style={{ marginBottom: 0 }}>
            <div className="sec-eyebrow"><span></span>Why Flashlab Creative</div>
            <h2 className="sec-heading">What Sets Us <em>Apart</em></h2>
            <p className="sec-sub">Unlike digital-only agencies, Flashlab Creative brings a real-world creative mindset to every print campaign. We don't just design pretty artwork we think about placement, audience, and impact at every step. Our process is straightforward and collaborative, meaning you're involved from the first concept all the way to final print approval.</p>
          </div>
          <div className="why-grid">
            {WHY_CARDS.map((card, i) => (
              <div className="why-card reveal" style={{ transitionDelay: `${i * 0.1}s` }} key={card.title}>
                <div className="why-card-icon"><i className={card.icon}></i></div>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------
           STATS BAND
      -------------------------------------- */}
      <div className="stats-band">
        <div className="wrap">
          <div className="stats-row">
            {STATS.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --------------------------------------
           FAQ — accordion
      -------------------------------------- */}
      <section className="section">
        <div className="wrap">
          <div className="centered reveal" style={{ marginBottom: '40px' }}>
            <div className="sec-eyebrow"><span></span>Got Questions?</div>
            <h2 className="sec-heading">Frequently Asked <em>Questions</em></h2>
            <p className="sec-sub">Everything you need to know about our E-Commerce service.</p>
          </div>
          <div className="faq-list reveal" style={{ transitionDelay: '.1s' }}>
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
           CONTACT BAND — final CTA
      -------------------------------------- */}
      <div className="contact-band">
        <h2>Ready to Start <em>Selling?</em></h2>
        <p>Let's build an e-commerce store that works as hard as you do.</p>
        <a href="/connect" className="btn-dark">Start a Project <i className="ri-arrow-right-up-line"></i></a>
      </div>
    </>
  );
}
