import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Services.css";

/* ============================================================
   STATIC DATA — transcribed from services.html + js/pages/services.js
   ============================================================ */

const MARQUEE_ITEMS = [
  "Brand Identity",
  "Digital Advertising",
  "Social Media Management",
  "Outdoor & Print Ads",
  "Web & App Development",
  "SEO / SEM Marketing",
  "Product Design",
  "Event Production",
  "Media Consulting",
  "Performance Marketing",
];

const HERO_STATS = [
  { value: "350+", label: "Satisfied Clients" },
  { value: "500+", label: "Successful Projects" },
  { value: "25+", label: "Creative Experts" },
];

const PILLARS = [
  {
    icon: "ri-award-fill",
    title: "Brand Identity",
    lines: [
      "Letterheads, brochures & business cards",
      "Logo design & visual language systems",
      "Email signatures & brand guidelines",
      "Packaging, envelopes & stationery",
    ],
  },
  {
    icon: "ri-global-line",
    title: "Online Presence",
    lines: [
      "Custom websites & web applications",
      "Social media setup & management",
      "SEO-optimised content strategy",
      "Digital marketing & paid campaigns",
    ],
  },
  {
    icon: "ri-megaphone-fill",
    title: "Advertising",
    lines: [
      "PPC ads, radio & theater campaigns",
      "Billboard & outdoor advertising",
      "Traditional print & media buying",
      "Performance tracking & optimisation",
    ],
  },
];

const SERVICES = [
  {
    num: "01",
    tag: "Print & OOH",
    titleLines: ["Outdoor &", "Print Ads"],
    desc: "Billboards, banners, brochures and more real-world campaigns that make your brand impossible to miss.",
    image: "/images/Website- out door print ads page.jpg.jpeg",
    link: "/services/outdoor-print-ads",
  },
  {
    num: "02",
    tag: "Paid Media",
    titleLines: ["Digital", "Advertising"],
    desc: "Targeted online ads across social, search and display networks built for visibility and conversions.",
    image: "/images/Website-Google Ads Campaign.jpg.jpeg",
    link: "/services/digital-advertising",
  },
  {
    num: "03",
    tag: "Search Marketing",
    titleLines: ["SEO / SEM", "Marketing"],
    desc: "Organic rankings and high-ROI paid campaigns that drive qualified traffic and real business growth.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    link: "/services/seo-sem-marketing",
  },
  {
    num: "04",
    tag: "Socials",
    titleLines: ["Social Media", "Management"],
    desc: "Consistent content, community management, and analytics across all major platforms.",
    image: "/images/SocialMediaMgt.png",
    link: "/services/social-media-management",
  },
  {
    num: "05",
    tag: "Design & Strategy",
    titleLines: ["Product Design", "& Strategies"],
    desc: "User-centric product design backed by strategic roadmaps that drive growth and differentiation.",
    image: "/images/Website-Strategy led from day one.jpg.jpeg",
    link: "/services/product-design-strategies",
  },
  {
    num: "06",
    tag: "Development",
    titleLines: ["Web & App", "Development"],
    desc: "Modern, fast, and conversion-focused websites and applications custom-built for your business.",
    image: "/images/6th card.png",
    link: "/services/web-app-development",
  },
  {
    num: "07",
    tag: "E-Commerce",
    titleLines: ["E-Commerce", "Solutions"],
    desc: "End-to-end online stores built to sell beautiful storefronts, seamless checkout, and growth-focused features.",
    image: "/images/Website-Susegad.jpeg",
    link: "/services/ecommerce",
  },
  {
    num: "08",
    tag: "Photography",
    titleLines: ["Photography", "& Video"],
    desc: "Professional photography and video crafted to capture your brand, products, and moments with visual impact.",
    image: "/images/photogaphy.png",
    link: "/html/services/photography-video.html",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discovery",
    desc: "We deep-dive into your brand, audience, and goals to build a complete picture before a single pixel is touched.",
  },
  {
    num: "02",
    title: "Strategy",
    desc: "Our team develops focused creative strategies that align messaging, platforms, and execution with your business objectives.",
  },
  {
    num: "03",
    title: "Creation",
    desc: "We create impactful visual assets that combine creativity, precision, and a strong understanding of your brand.",
  },
  {
    num: "04",
    title: "Deliver & Grow",
    desc: "We launch, monitor, and refine every campaign to ensure long-term growth and lasting brand impact.",
  },
];

const FAQS = [
  {
    q: "What services does Flashlab Creative offer?",
    a: "We offer a comprehensive range of media and marketing services including brand identity design, digital advertising, social media management, outdoor & print ads, web & app development, SEO/SEM marketing, product design & strategy, event production, and more.",
  },
  {
    q: "How long has Flashlab Creative been operating?",
    a: "FlashLab Creative has been building impactful brand experiences since 2018, backed by years of expertise in creative marketing and digital communication. Founder Ankith Kedar brings over 15 years of industry experience across media, events, branding, UI/UX, web design, and marketing strategy.",
  },
  {
    q: "Do you work with businesses outside Goa?",
    a: "Absolutely. While we're proudly based in Margao, Goa, we work with clients across India and internationally. Our digital-first approach means geography is never a barrier.",
  },
  {
    q: "What industries do you specialise in?",
    a: "We have deep expertise across hospitality, restaurants & food, real estate, retail & e-commerce, fitness & wellness, sports & events, lifestyle brands, and professional services. Our portfolio spans 350+ clients and 500+ projects.",
  },
  {
    q: "How do I start a project with Flashlab?",
    a: "Simply connect with us through our Contact page or email us at contact@flashlabcreative.com. We'll schedule a discovery call to understand your goals, timeline, and vision before crafting a tailored proposal within 48 hours.",
  },
  {
    q: "How long does a typical project take?",
    a: "Timelines vary by scope. A brand identity package typically takes 2–3 weeks. A website ranges from 4–8 weeks. Social media management is an ongoing engagement. Digital advertising campaigns can launch in as little as 1–2 weeks.",
  },
];

function ServiceCard({ svc }) {
  const isInternal = svc.link.startsWith("/");
  const CardTag = isInternal ? Link : "a";
  const cardProps = isInternal ? { to: svc.link } : { href: svc.link };

  return (
    <CardTag className="svc-card" {...cardProps}>
      <div className="svc-bg" style={{ backgroundImage: `url('${svc.image}')` }}></div>
      <div className="svc-gradient"></div>
      <div className="svc-accent"></div>
      <div className="svc-num-badge">{svc.num}</div>
      <div className="svc-content">
        <span className="svc-tag">{svc.tag}</span>
        <h3 className="svc-title">
          {svc.titleLines[0]}
          <br />
          {svc.titleLines[1]}
        </h3>
        <p className="svc-desc">{svc.desc}</p>
        <span className="svc-explore">
          Explore <i className="ri-arrow-right-line"></i>
        </span>
      </div>
    </CardTag>
  );
}

export default function Services() {
  /* ------------------------------------------------------------
     SCROLL REVEAL — mirrors main.js's IntersectionObserver over
     .reveal / .reveal-left / .reveal-right elements on this page.
     ------------------------------------------------------------ */
  useEffect(() => {
    const targets = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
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
      clone.setAttribute("aria-hidden", "true");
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
        track.style.setProperty("--tw", "-" + offset + "px");
        track.style.animationDuration = Math.round(offset / 80) + "s";
      }
    });
  }, []);

  /* ------------------------------------------------------------
     FAQ ACCORDION — mirrors js/pages/services.js: only one
     item open at a time, clicking the open item closes it.
     ------------------------------------------------------------ */
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (i) => setOpenFaq((prev) => (prev === i ? null : i));

  return (
    <div className="services-page">
      {/* --------------------------------------
           PAGE HERO
      -------------------------------------- */}
      <section className="page-hero">
        <div className="wrap hero-inner">
          <div className="hero-eyebrow reveal">
            <span></span>What We Do
          </div>
          <h1 className="reveal" style={{ transitionDelay: "0.1s" }}>
            Creating
            <br />
            <em>Impactful Ideas</em>
            <br />
            For Your Business
          </h1>
          <p className="page-hero-sub reveal" style={{ transitionDelay: "0.2s" }}>
            Backed by 15+ years of expertise, Flashlab Creative builds engaging campaigns
            across social, outdoor, radio, and event PR that strengthen brand presence and
            audience connection.
          </p>
          <div className="hero-stats-row reveal" style={{ transitionDelay: "0.3s" }}>
            {HERO_STATS.map((stat, i) => (
              <Fragment key={stat.label}>
                <div className="hstat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
                {i < HERO_STATS.length - 1 && <div className="hero-divider"></div>}
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------
           MARQUEE STRIP — green background, black text
      -------------------------------------- */}
      <div className="marquee-strip">
        <div className="marquee-track" ref={marqueeTrackRef}>
          {MARQUEE_ITEMS.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      {/* --------------------------------------
           ABOUT SERVICES — intro split
      -------------------------------------- */}
      <section className="section">
        <div className="wrap">
          <div className="intro-split">
            <div className="intro-img reveal">
              <img
                className="intro-img-main"
                src="/images/service-page.png"
                alt="About Services"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80";
                }}
              />
            </div>
            <div className="intro-content reveal" style={{ transitionDelay: "0.15s" }}>
              <div className="sec-eyebrow">
                <span></span>About Services
              </div>
              <h2 className="sec-heading" style={{ marginBottom: "20px" }}>
                Impactful Ideas
                <br />
                For Your <em>Business</em>
              </h2>
              <p>
                Backed by 15+ years of expertise, Flashlab Creative builds engaging campaigns
                across social, outdoor, radio, and event PR that strengthen brand presence and
                audience connection.
              </p>
              <p>
                Our team of storytellers and innovators ensures every campaign stands out,
                combining smart planning with elegant execution to help brands grow and shine.
              </p>
              <Link to="/connect" className="btn-primary">
                Get In Touch <i className="ri-arrow-right-up-line"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           THREE PILLARS — Our Approach
      -------------------------------------- */}
      <section className="section section-alt pillars-section">
        <div className="wrap">
          <div className="centered reveal" style={{ marginBottom: "52px" }}>
            <div className="sec-eyebrow">
              <span></span>Our Approach
            </div>
            <h2 className="sec-heading pillars-big-heading">
              Three Pillars of
              <br />
              <em>Excellence</em>
            </h2>
          </div>
          <div className="pillars-grid reveal">
            {PILLARS.map((pillar) => (
              <div className="pillar-box" key={pillar.title}>
                <div className="pillar-icon">
                  <i className={pillar.icon}></i>
                </div>
                <h3>{pillar.title}</h3>
                <ul className="pillar-lines">
                  {pillar.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------
           WHAT WE OFFER — service cards
      -------------------------------------- */}
      <section className="services-section" id="services">
        <div className="wrap">
          <div className="services-header reveal">
            <div className="sec-eyebrow">
              <span></span>What We Offer
            </div>
            <h2 className="sec-heading">
              Wide Range of <em>Services</em>
            </h2>
            <p
              className="sec-sub"
              style={{ textAlign: "center", marginLeft: "auto", marginRight: "auto", maxWidth: "100%" }}
            >
              Wide Range of Media Services encompasses our diverse offerings, including graphic
              design, video production, social media content, and digital marketing.
              <br />
              We deliver creative, high-impact solutions tailored to elevate your brand across
              multiple platforms.
            </p>
          </div>

          {/* Top row: 4 cards */}
          <div className="svc-grid-top reveal" style={{ transitionDelay: "0.1s" }}>
            {SERVICES.slice(0, 4).map((svc) => (
              <ServiceCard svc={svc} key={svc.num} />
            ))}
          </div>

          {/* Bottom row: 4 cards */}
          <div className="svc-grid-top reveal" style={{ transitionDelay: "0.2s", marginTop: "24px" }}>
            {SERVICES.slice(4, 8).map((svc) => (
              <ServiceCard svc={svc} key={svc.num} />
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------
           PROCESS — how we work
      -------------------------------------- */}
      <section className="section" style={{ padding: "52px 0 56px" }}>
        <div className="wrap">
          <div className="centered reveal" style={{ marginBottom: "44px" }}>
            <div className="sec-eyebrow">
              <span></span>Our Process
            </div>
            <h2 className="sec-heading">
              How We <em>Work</em>
            </h2>
            <p className="sec-sub">
              A thoughtful and collaborative approach designed to bring your vision to life with
              creativity and precision.
            </p>
          </div>
          <div className="process-steps reveal">
            {PROCESS_STEPS.map((step) => (
              <div className="process-step" key={step.num}>
                <div className="step-num">{step.num}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------
           FAQ — accordion
      -------------------------------------- */}
      <section className="section section-alt" id="faq" style={{ padding: "52px 0 72px" }}>
        <div className="wrap">
          <div className="centered reveal" style={{ marginBottom: "36px" }}>
            <div className="sec-eyebrow">
              <span></span>Got Questions?
            </div>
            <h2 className="sec-heading">
              Frequently Asked <em>Questions</em>
            </h2>
            <p className="sec-sub">Everything you need to know about working with Flashlab Creative.</p>
          </div>
          <div className="faq-list reveal">
            {FAQS.map((faq, i) => (
              <div className={`faq-item${openFaq === i ? " open" : ""}`} key={faq.q}>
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
    </div>
  );
}
