import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './OutdoorPrintAds.css';

/* ============================================================
   STATIC DATA — transcribed from html/services/outdoor-print-ads.html
   ============================================================ */

const MARQUEE_ITEMS = [
  'Billboards',
  'Hoardings',
  'Bus Shelter Ads',
  'Flyers & Brochures',
  'Roller Banners',
  'Event Signage',
  'Window Graphics',
  'Catalogues',
  'Posters',
  'Magazine Ads',
];

const WORK_IMAGES = [
  {
    src: '/images/Website-out door print ads page (menu).jpg.png',
    alt: 'Design Process',
  },
  {
    src: '/images/Website-out door print ads page (standees).jpg.png',
    alt: 'Design Process',
  },
];

const TYPE_CARDS = [
  {
    num: '01',
    title: 'Static Billboards',
    desc: 'Large-format static displays designed to maximise visibility on high-traffic roads and junctions. Bold, readable, and built for impact at 100km/h.',
  },
  {
    num: '02',
    title: 'Portable Digital Billboards',
    desc: 'Mobile digital displays that take your campaign wherever the crowd is events, festivals, roadshows, and high-footfall locations across Goa.',
  },
  {
    num: '03',
    title: 'Flex Frame Billboards',
    desc: 'Lightweight and cost-effective flex banners with vivid, weather-resistant printing ideal for long-term outdoor exposure and high-visibility placements.',
  },
  {
    num: '04',
    title: 'Signage Billboards',
    desc: 'Custom fabricated signage for retail fronts, corporate parks, and hospitality venues. Premium materials, precision installation, lasting impressions.',
  },
  {
    num: '05',
    title: 'Hoarding & Transit Ads',
    desc: 'Bus shelters, railway hoardings, and transit advertising placements that put your brand in front of thousands of daily commuters across the region.',
  },
  {
    num: '06',
    title: 'Print Collateral',
    desc: 'Flyers, brochures, catalogues, posters, and event collateral crafted to the same standard as our outdoor campaigns premium design, print-ready files.',
  },
];

const DESIGN_CARDS = [
  {
    icon: 'ri-layout-4-line',
    title: 'Billboards & Hoardings',
    desc: 'High-impact outdoor displays for roadsides, junctions, and high-visibility locations.',
  },
  {
    icon: 'ri-file-text-line',
    title: 'Flyers & Brochures',
    desc: 'Compact print materials designed to convert from A4 flyers to multi-page brochures.',
  },
  {
    icon: 'ri-bar-chart-grouped-line',
    title: 'Roller Banners & Posters',
    desc: 'Event-ready display solutions that look professional in any setting.',
  },
  {
    icon: 'ri-image-2-line',
    title: 'Window & Event Signage',
    desc: 'Custom graphics for retail windows, conference spaces, exhibitions, and brand activations.',
  },
  {
    icon: 'ri-newspaper-line',
    title: 'Magazine & Press Ads',
    desc: 'Full-page, half-page, and quarter-page ads designed to stand out on the printed page.',
  },
  {
    icon: 'ri-bus-line',
    title: 'Bus Shelter & Transit Ads',
    desc: 'High-frequency placements that build brand recall among daily commuters.',
  },
  {
    icon: 'ri-book-open-line',
    title: 'Catalogues & Lookbooks',
    desc: 'Premium multi-page print books for hospitality, fashion, F&B, and retail clients.',
  },
  {
    icon: 'ri-map-pin-2-line',
    title: 'Point-of-Sale Displays',
    desc: 'In-store display materials that guide customers and reinforce brand presence at the point of purchase.',
  },
];

const WHY_CARDS = [
  {
    icon: 'ri-eye-line',
    title: 'Designs That Stop People',
    desc: 'From thumb-stopping print creatives to compelling outdoor copy, we produce attention-halting designs built to capture eyes instantly and drive your audience to act.',
  },
  {
    icon: 'ri-bar-chart-line',
    title: 'Results We Track Together',
    desc: "We monitor every campaign's performance analysing response rates and engagement to ensure your print budget is always working as hard as possible.",
  },
  {
    icon: 'ri-shield-check-line',
    title: 'Brand Standards, Always',
    desc: 'Every piece is produced in line with your brand guidelines consistent colour, typography, and tone across every format and placement.',
  },
  {
    icon: 'ri-shake-hands-line',
    title: 'Hands-On, Every Step',
    desc: 'Unlike agencies that design and disappear, Flashlab Creative stays with you from brief to final print refining, advising, and always focused on your best outcome.',
  },
  {
    icon: 'ri-camera-3-line',
    title: 'State-of-the-Art Production',
    desc: 'In-house photography, drone aerials, and studio setups mean every visual in your campaign is produced to the highest standard before it goes to print.',
  },
  {
    icon: 'ri-map-pin-line',
    title: 'Local Expertise, National Reach',
    desc: "Deeply embedded in Goa's hospitality and F&B ecosystem, with campaigns extending across major Indian cities. We know this market better than anyone.",
  },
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
    a: 'We design billboards, hoardings, bus shelter ads, flyers, brochures, catalogues, roller banners, posters, window graphics, event signage, and newspaper and magazine advertisements covering the full spectrum of print and outdoor formats.',
  },
  {
    q: 'Can you match our existing brand guidelines?',
    a: "Absolutely. We work from your brand guidelines to ensure every printed piece is fully consistent with your website, social media, and all other marketing materials. If you don't have guidelines yet, we can help you create them.",
  },
  {
    q: 'Do you handle the printing and installation too?',
    a: "Yes. We work with trusted print and installation partners across Goa and can manage the entire process from artwork to final hoarding installation so you don't have to coordinate multiple vendors.",
  },
  {
    q: 'Do you work with clients outside Goa?',
    a: "Absolutely. While we're proudly based in Margao, Goa, we work with clients across India and internationally. Our digital-first process means geography is never a barrier everything from brief to final delivery happens seamlessly online.",
  },
  {
    q: "What's the turnaround time for a print campaign?",
    a: 'Turnaround depends on the scope a single flyer can be ready in 24–48 hours, while a full outdoor campaign typically takes 5–10 working days from brief to print-ready files. We always work to your deadline.',
  },
];

export default function OutdoorPrintAds() {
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
    <>
      {/* --------------------------------------
           PAGE HERO
      -------------------------------------- */}
      <section className="page-hero" style={{ paddingTop: '220px' }}>
        <div className="wrap">
          <div className="hero-eyebrow reveal">
            <span></span>Service Detail
          </div>
          <h1 className="reveal" style={{ transitionDelay: '.1s' }}>
            Outdoor &amp;<br /><em>Print</em> Ads
          </h1>
          <p className="page-hero-sub reveal" style={{ transitionDelay: '.2s' }}>
            Not everything happens on a screen. We create outdoor and print campaigns that are designed to
            stand out whether it&rsquo;s a billboard, hoarding, brochure, packaging or an in-store display.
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
                src="/images/Website- out door print ads page.jpg.jpeg"
                alt="Outdoor & Print Ads"
              />
              <div className="img-badge">
                <strong>10+</strong>
                <span>Yrs Exp.</span>
              </div>
            </div>
            <div className="overview-content reveal" style={{ transitionDelay: '.15s' }}>
              <div className="sec-eyebrow">
                <span></span>Service Overview
              </div>
              <h2 className="sec-heading" style={{ marginBottom: '20px' }}>
                Making Your Brand<br /><em>Impossible</em> to Miss
              </h2>
              <p>
                At Flashlab Creative, we produce bold advertising solutions from billboards and hoardings
                to print collateral that command attention in the real world. Our designs combine striking
                visuals with strategic messaging that elevates your brand in physical environments.
              </p>
              <p>
                Every piece we produce is brand-consistent, strategically designed, and print-ready to the
                highest production standards. From a single flyer to a full outdoor campaign, we handle it
                all.
              </p>
              <Link to="/connect" className="btn-primary">
                Start a Project <i className="ri-arrow-right-up-line"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           OUR WORK — billboard showcase + type cards
      -------------------------------------- */}
      <section className="section section-alt">
        <div className="wrap">
          <div className="sec-eyebrow reveal">
            <span></span>Our Work
          </div>
          <h2 className="sec-heading reveal" style={{ transitionDelay: '.08s', marginBottom: '40px' }}>
            Campaigns That<br /><em>Perform</em> in the Real World
          </h2>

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
                style={{ position: 'relative', overflow: 'hidden', borderRadius: '4px', height: '500px' }}
                key={img.src}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    transition: 'transform 0.7s cubic-bezier(0.4,0,0.2,1)',
                  }}
                  onMouseEnter={handleImgEnter}
                  onMouseLeave={handleImgLeave}
                />
              </div>
            ))}
          </div>

          {/* Billboard format types */}
          <div className="types-grid reveal" style={{ transitionDelay: '.16s' }}>
            {TYPE_CARDS.map((card) => (
              <div className="type-card" key={card.num}>
                <div className="type-num">{card.num}</div>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------
           WHAT WE DESIGN — format icon grid
      -------------------------------------- */}
      <section className="section">
        <div className="wrap">
          <div className="centered reveal" style={{ marginBottom: '44px' }}>
            <div className="sec-eyebrow">
              <span></span>Formats We Cover
            </div>
            <h2 className="sec-heading">Every Format, <em>Covered</em></h2>
          </div>
          <div className="design-grid reveal" style={{ transitionDelay: '.1s' }}>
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
          <div className="contact-band">
            <Link to="/portfolio" className="btn-dark">
              Our Portfolio <i className="ri-arrow-right-up-line"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           WHY FLASHLAB CREATIVE — differentiators
      -------------------------------------- */}
      <section className="section section-alt">
        <div className="wrap">
          <div className="centered reveal" style={{ marginBottom: 0 }}>
            <div className="sec-eyebrow">
              <span></span>Why Flashlab Creative
            </div>
            <h2 className="sec-heading">What Sets Us <em>Apart</em></h2>
            <p className="sec-sub">
              Our outdoor and print campaigns are built on strategic thinking, premium production, and
              relentless attention to brand consistency.
            </p>
          </div>
          <div className="why-grid">
            {WHY_CARDS.map((card, i) => (
              <div className="why-card reveal" style={{ transitionDelay: `${i * 0.1}s` }} key={card.title}>
                <div className="why-card-icon">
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
            <div className="sec-eyebrow">
              <span></span>Got Questions?
            </div>
            <h2 className="sec-heading">Frequently Asked <em>Questions</em></h2>
            <p className="sec-sub">Everything you need to know about our Outdoor &amp; Print Ads service.</p>
          </div>
          <div className="faq-list reveal" style={{ transitionDelay: '.1s' }}>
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
           CONTACT BAND — final CTA
      -------------------------------------- */}
      <div className="contact-band">
        <h2>Ready to Make an <em>Impact?</em></h2>
        <p>Let&rsquo;s create print and outdoor campaigns that stop people in their tracks.</p>
        <Link to="/connect" className="btn-dark">
          Start a Project <i className="ri-arrow-right-up-line"></i>
        </Link>
      </div>
    </>
  );
}
