import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Portfolio.css';

/* ============================================================
   STATIC DATA — transcribed from portfolio.html
   ============================================================ */

const HERO_STATS = [
  { count: 200, suffix: '+', label: 'Projects Delivered' },
  { count: 10, suffix: '+', label: 'Years Of Experience' },
  { count: 98, suffix: '%', label: '% Client Retention' },
];

const HERO_LOGOS_COL1 = [
  { src: 'images/logos/tikibab-final.png', alt: 'Tikibab' },
  { src: 'images/logos/mikes.png', alt: "Mike's Place" },
  { src: 'images/logos/noorbridals.png', alt: 'Noor Bridals' },
  { src: 'images/logos/pedros.png', alt: "Pedro's" },
  { src: 'images/logos/colvaplaza.png', alt: 'Colva Plaza' },
  { src: 'images/logos/Caravel-Logo.png', alt: 'Caravel' },
];

const HERO_LOGOS_COL2 = [
  { src: 'images/logos/brane.png', alt: 'Brane' },
  { src: 'images/logos/theorigin.png', alt: 'The Origin' },
  { src: 'images/logos/magzika.png', alt: 'Magzika' },
  { src: 'images/logos/caliber2.png', alt: 'Caliber' },
  { src: 'images/logos/Latin-Quarter-blue.png', alt: 'Latin Quarter' },
  { src: 'images/logos/Surf-house-logo.png', alt: 'Surf House' },
];

const HERO_LOGOS_COL3 = [
  { src: 'images/logos/ewater.png', alt: 'eWater' },
  { src: 'images/logos/gen.png', alt: 'Gen' },
  { src: 'images/logos/Deltin-Casino.png', alt: 'Deltin Casino' },
  { src: 'images/logos/heineken.png', alt: 'Krank' },
  { src: 'images/logos/Papiillon-Logo.png', alt: 'Papillon' },
  { src: 'images/logos/fc-goa.png', alt: 'FC Goa' },
];

const MARQUEE_ITEMS = [
  'BRANDING', 'DIGITAL ADVERTISING', 'SOCIAL MEDIA', 'WEB & APP DEV', 'SEO / SEM',
  'E-COMMERCE', 'OUTDOOR & PRINT', 'PRODUCT DESIGN', 'CONTENT PRODUCTION', 'EVENT ACTIVATION',
];

const WORK_FILTERS = [
  { filter: 'all', label: 'All Work' },
  { filter: 'branding', label: 'Branding' },
  { filter: 'digital', label: 'Digital' },
  { filter: 'social', label: 'Social Media' },
  { filter: 'web', label: 'Web & App' },
  { filter: 'print', label: 'Print & OOH' },
  { filter: 'ecommerce', label: 'E-Commerce' },
];

/* Best Work — #worksGrid (first instance) */
const WORKS = [
  {
    cats: 'branding,digital,social',
    href: 'https://www.instagram.com/surfhouse.goa',
    bgClass: 'bg-a',
    img: 'images/surfhouse.png',
    imgAlt: 'Coastal Hospitality Group',
    yearMarker: '2024 · Featured',
    overlayTag: 'Featured Project',
    overlayIcon: 'ri-award-line',
    overlayTitle: '',
    workYear: '2024 · Featured',
    workTitle: 'Surfhouse',
    workDesc: 'A full rebrand that delivered 3× revenue growth in 12 months.',
    tags: ['Branding', 'Digital'],
  },
  {
    cats: 'ecommerce,web',
    href: 'https://www.instagram.com/fomentorealty',
    bgClass: 'bg-b',
    img: 'images/fomento reality.jpeg',
    imgAlt: 'Goa Real Estate E-Commerce',
    overlayTag: 'E-Commerce',
    overlayTitle: 'Goa Real Estate D2C Platform',
    workYear: '2023',
    workTitle: 'Real Estate D2C E-Commerce Build',
    workDesc: 'End-to-end e-commerce with SEO, performance ads, and CRM integration.',
    tags: ['E-Commerce', 'Web Dev'],
  },
  {
    cats: 'branding,print',
    bgClass: 'bg-d',
    img: 'images/menu resized.png',
    imgAlt: 'Luxury Resort Brand Identity',
    overlayTag: 'Branding',
    overlayTitle: 'Luxury Resort Identity Suite',
    workYear: '2022',
    workTitle: 'Luxury Resort Brand Identity & Print Suite',
    workDesc: 'Logo, guidelines, stationery, menus, and outdoor signage.',
    tags: ['Branding', 'Print'],
  },
  {
    cats: 'branding,print',
    href: 'https://www.instagram.com/surfhouse.goa',
    bgClass: 'bg-f',
    img: 'images/Website- out door print ads page.jpg.jpeg',
    imgAlt: 'Construction Co. Billboard',
    overlayTag: 'OOH',
    overlayTitle: 'Construction Co. Identity + Billboard',
    workYear: '2020',
    workTitle: 'Corporate Identity-South Goa Construction Co.',
    workDesc: 'Brand strategy and an OOH billboard campaign across South Goa.',
    tags: ['Branding', 'OOH'],
  },
  {
    cats: 'social',
    href: 'https://www.instagram.com/theorigin_goa',
    bgClass: 'bg-g',
    img: 'images/the origin.png',
    imgAlt: 'Restaurant Chain Social Media',
    overlayTag: 'Social Media',
    overlayTitle: 'Restaurant Chain -12-Month Growth',
    workYear: '2019',
    workTitle: 'Social Media Growth- Restaurant Chain',
    workDesc: '12-month management growing followers from 800 to 42K organically.',
    tags: ['Social Media', 'Content'],
  },
  {
    cats: 'web',
    bgClass: 'bg-a',
    img: 'images/Website-Google Ads Campaign.jpg.jpeg',
    imgAlt: "Flashlab's First Web Launch",
    overlayTag: 'Visibility',
    overlayTitle: 'Creative ads that capture attention',
    workYear: '2025',
    workTitle: 'Digital Ad',
    workDesc: 'Creative digital ads that connect brands with the right audience and turn attention into action.',
    tags: ['Visibility', 'Reach'],
  },
];

/* Our Journey — founder early works */
const ANKITH_WORKS = [
  { bgClass: 'bg-e', img: 'images/timeline/southdeck4.jpg', alt: 'Visual Identity', year: '2013', title: 'Visual Identity Local Retailer', cat: 'Branding · Signage' },
  { bgClass: 'bg-c', img: 'images/timeline/mambo1.jpg', alt: 'Event Collateral', year: '2015', title: 'Event Collateral Sunburn Pre-Party', cat: 'Print · Event Design' },
  { bgClass: 'bg-d', img: 'images/timeline/southdeck3.jpg', alt: 'Portfolio Website', year: '2015', title: 'Portfolio Website Personal', cat: 'Web Design' },
  { bgClass: 'bg-b', img: 'images/timeline/2020-bartend.png', alt: 'Cafe Brand Identity', year: '2016', title: 'Cafe Brand Identity North Goa', cat: 'Branding · Print' },
];

const ANURAJ_WORKS = [
  { bgClass: 'bg-a', imgStyle: { filter: 'hue-rotate(90deg)' }, img: 'images/timeline/2018-blasterjaxx.png', alt: 'First CMS Website', year: '2014', title: 'First CMS Website Services Co.', cat: 'Web Dev' },
  { bgClass: 'bg-g', img: 'images/timeline/2019pipa.png', alt: 'Mobile Web App', year: '2015', title: 'Mobile Web App Ticketing System', cat: 'Web Dev · UX' },
  { bgClass: 'bg-h', img: 'images/timeline/2018-cyrus.png', alt: 'Google Ads Campaign', year: '2015', title: 'Google Ads Campaign Retail Brand', cat: 'Digital Ads · SEM' },
  { bgClass: 'bg-f', img: 'images/timeline/2019-deltin-life.png', alt: 'SEO Strategy', year: '2016', title: 'SEO Strategy Hospitality Client', cat: 'SEO · Analytics' },
];

/* Journey timeline milestones */
const JOURNEY_MILESTONES = [
  { key: 'groundwork', railLabel: '2013–2016', year: '2013–2016', title: 'The Groundwork', desc: 'Before there was a studio, there were two freelancers building the skills, client relationships, and creative instincts that Flashlab would later run on.' },
  { key: 'launch', railLabel: '2017', year: '2017', title: 'Flashlab Begins', desc: 'Ankith and Anuraj turned years of freelance experience into a registered studio in Margao. Flashlab Creative opened its doors two founders, one shared laptop, and a plan to bring proper creative work to Goa.', highlightIcon: 'ri-flashlight-line', highlightText: 'Flashlab Creative founded in Margao, Goa.' },
  { key: 'growth', railLabel: '2020', year: '2020', title: 'Growing the Team & Client Base', desc: "What started as a two person studio grew into a small creative team, taking on hospitality, F&B, and retail clients across Goa and building the roster that would define Flashlab's early reputation.", highlightIcon: 'ri-team-line', highlightText: 'Team and client roster growing steadily across Goa.' },
  { key: 'expansion', railLabel: '2023', year: '2023', title: 'Expanding Our Creative Capabilities', desc: 'Flashlab added in house photography, videography, and performance marketing capability becoming a genuine 360° creative partner instead of a single service studio.', highlightIcon: 'ri-camera-3-line', highlightText: '360° in-house production: photo, video, and performance media.' },
  { key: 'today', railLabel: 'Today', year: 'Today', title: '10+ Years, 350+ Brands and Still Building', desc: "From that first shared laptop to Goa's leading creative agency a full team, hundreds of brands served, and hundreds of projects delivered. And we're just getting started.", highlightIcon: 'ri-rocket-2-line', highlightText: 'Still building the next chapter starts with your project.' },
];

const JOURNEY_STATS = [
  { num: '10+', label: 'Years' },
  { num: '350+', label: 'Brands' },
  { num: '500+', label: 'Projects' },
];

/* Out in the World — social proof panels */
const PROOF_PANELS = [
  { href: 'https://www.instagram.com/flashlab.creative', iconWrap: 'ig', icon: 'ri-instagram-line', platform: 'Instagram', desc: 'Work, shoots & behind the scenes', delay: '.3s' },
  { href: 'https://www.behance.net/flashlacreative', iconWrap: 'be', icon: 'ri-behance-fill', platform: 'Behance', desc: 'Selected projects & case studies', delay: '.2s' },
  { href: 'https://www.linkedin.com/company/flashlabcreative', iconWrap: 'li', icon: 'ri-linkedin-fill', platform: 'LinkedIn', desc: 'Ideas, updates & agency life', delay: '.1s' },
  { href: 'https://www.google.com/maps/search/Flashlab+Creative+Margao+Goa', iconWrap: 'go', icon: 'ri-google-fill', platform: 'Google Reviews', desc: 'Straight from the people we work with', delay: '.3s' },
];

const CREATIVE_FILTERS = [
  { filter: 'all', label: 'All Work' },
  { filter: 'gym-fitness', label: 'Sports' },
  { filter: 'restaurant-hospitality', label: 'Restaurant & Hospitality' },
  { filter: 'nightlife-entertainment', label: 'Nightlife & Entertainment' },
  { filter: 'retail-lifestyle', label: 'Retail & Lifestyle' },
  { filter: 'tourism', label: 'Tourism' },
  { filter: 'finance', label: 'Finance' },
];

/* Our Creative Portfolio — case study preview cards */
const CASE_STUDIES = [
  { cats: 'gym-fitness', href: './case-studies/next-level.html', bgClass: 'bg-a', img: 'images/case-studies/next-level/cover.jpg', imgAlt: 'Gym & Fitness', overlayTag: 'Gym & Fitness', overlayTitle: 'Next Level Gym & Fitness', workYear: 'Gym & Fitness', workTitle: 'Next Level Gym & Fitness', workDesc: 'Next Level Gym & Fitness had an established local presence and loyal members but lacked a consistent social media strategy. They approached us to strengthen their brand, increase visibility, attract new members, and build a more engaged online community.' },
  { cats: 'restaurant-hospitality', href: './case-studies/robins-ark.html', bgClass: 'bg-b', img: 'images/case-studies/robinsark.jpeg', imgAlt: "Robin's Ark", overlayTag: 'Restaurant', overlayTitle: 'Robin’s Ark', workYear: 'Restaurant', workTitle: 'Robin’s Ark', workDesc: "Robin's Ark is a popular dining destination known for its vibrant ambience and live experiences. For the past four years, we've managed its digital presence through Instagram, Google Business Profile optimization, and online reputation management, helping strengthen its brand and customer engagement." },
  { cats: 'tourism', href: './case-studies/surf-house.html', bgClass: 'bg-c', img: 'images/case-studies/surf-house/o1.jpg', imgAlt: 'Surf House Resort', overlayTag: 'Restaurant & Hospitality', overlayTitle: 'Surf House Resort', workYear: 'Restaurant & Hospitality', workTitle: ' Surf House Resort ', workDesc: 'Surf House Resort approached us to strengthen its social media presence, enhance visual storytelling, and increase brand awareness. At the time, the resort had 328 followers and lacked a consistent content strategy and cohesive visual identity.' },
  { cats: 'restaurant-hospitality', href: './case-studies/magzika.html', bgClass: 'bg-d', img: 'images/case-studies/magzika/m3.png', imgAlt: 'Magzika Beach Shack', overlayTag: 'Hospitality', overlayTitle: 'Magzika Beach Shack', workYear: 'Restaurant', workTitle: 'Magzika Beach Shack', workDesc: 'Magzika Beach Shack approached us to strengthen its social media presence, showcase its food, cocktails, and live music events, and improve overall content performance. At the time, the Instagram profile lacked consistency, highlights were incomplete, and reels had limited organic reach.' },
  { cats: 'nightlife-entertainment', href: './case-studies/club-rickys.html', bgClass: 'bg-e', img: 'images/case-studies/club-rickys.jpg', imgAlt: "Club Ricky's", overlayTag: 'Nightlife', overlayTitle: "Club Ricky's Nightlife", workYear: 'Nightlife', workTitle: "Club Ricky's", workDesc: "Club Ricky's, a poolside nightlife destination in Baga, Goa, approached us to build a stronger online presence through quality shoots, consistent content, sharper event promotions, and a more effective way of showcasing its nightlife experience." },
  { cats: 'retail-lifestyle', href: './case-studies/susegad.html', bgClass: 'bg-f', img: 'images/susegad thumbnail.jpeg', imgAlt: 'Susegad The Fragrance of Goa', overlayTag: 'Retail & Lifestyle', overlayTitle: 'Susegad The Fragrance of Goa Perfume', workYear: 'Retail & Lifestyle', workTitle: 'Susegad The Fragrance of Goa', workDesc: 'Susegad approached us to increase engagement, build stronger brand awareness, and showcase their full range of Goan perfumes, candles, and attars through a highly active, trend-led social media presence.' },
  { cats: 'restaurant-hospitality', href: './case-studies/the-origin.html', bgClass: 'bg-g', img: 'images/case-studies/the-origin/d2.jpg', imgAlt: 'The Origin', overlayTag: 'Nightlife', overlayTitle: 'The Origin Restaurant ', workYear: 'Nightlife & Entertainment', workTitle: 'The Origin', workDesc: 'We partnered with The Origin from day one, building their social media presence from scratch over a 4-year period. Our strategy focused on event coverage, live screenings, and promotional reels to establish them as a leading local football bar.' },
  { cats: 'restaurant-hospitality', href: './case-studies/tikibab.html', bgClass: 'bg-g', img: 'images/case-studies/tikibab/hero new.png', imgAlt: 'Tikibab Beach Shack', overlayTag: 'Hospitality', overlayTitle: 'Tikibab Beach Shack', workYear: 'Restaurant & Hospitality', workTitle: 'Tikibab Beach Shack', workDesc: 'Tikibab evolved into a stronger digital brand with an engaging social media presence through our long-term strategy encompassing photography, daily event creatives, and curated experiences like the Tiki Sundowner.' },
  { cats: 'restaurant-hospitality', href: './case-studies/babs-hideout.html', bgClass: 'bg-g', img: 'images/case-studies/babs-hideout/babs drink poster .jpeg', imgAlt: 'The Origin', overlayTag: 'Nightlife', overlayTitle: 'Babs Hideout', workYear: 'Nightlife & Entertainment', workTitle: 'Babs Hideout', workDesc: 'We partnered with Babs Hideout from day one, building their social media presence. Our long term strategy helped Babs hideout establish a strong and recognisable digital presence across Instagram.' },
  { cats: 'restaurant-hospitality', href: './case-studies/mikes-place.html', bgClass: 'bg-i', img: 'images/case-studies/mikes-place/cover.jpeg', imgAlt: "Mike's Place", overlayTag: 'Hospitality', overlayTitle: "Mike's Place Restaurant", workYear: 'Restaurant & Hospitality', workTitle: "Mike's Place", workDesc: "Mike's Place partnered with us to redesign their visual identity and improve their live music promotions. Through a mix of trend-based content, customer testimonials, and targeted ads, we successfully grew their followers by 33%." },
  { cats: 'finance', href: './case-studies/finance-with-akshay.html', bgClass: 'bg-i', img: 'images/case-studies/finance-akshay/cover.jpg', imgAlt: "Mike's Place", overlayTag: 'Finance', overlayTitle: 'Finance with Akshay', workYear: 'Finance & Income', workTitle: 'Finance with Akshay', workDesc: 'To build Finance With Akshay as a credible and recognisable personal brand, we developed a strategy that combined expert-led content with a consistent visual and communication style.' },
];

/* ============================================================
   COMPONENT
   ============================================================ */

export default function Portfolio() {
  /* ---------- HASH LINKS — scroll to section, offsetting the fixed navbar ---------- */
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const scrollToHash = () => {
      const el = document.getElementById(id);
      if (!el) return false;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const y = el.getBoundingClientRect().top + window.scrollY - 150;
      window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
      return true;
    };
    const raf = requestAnimationFrame(() => {
      if (!scrollToHash()) {
        setTimeout(scrollToHash, 200);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [location]);

  /* ---------- SCROLL REVEAL (.sr / .sr-l / .sr-r) ---------- */
  useEffect(() => {
    const els = document.querySelectorAll('.sr, .sr-l, .sr-r');
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* ---------- MARQUEE — seamless infinite loop ---------- */
  const marqueeTrackRef = useRef(null);
  useEffect(() => {
    const track = marqueeTrackRef.current;
    if (!track) return;
    const half = MARQUEE_ITEMS.length;
    if (track.children.length < half * 2) return;
    const raf = requestAnimationFrame(() => {
      const items = track.children;
      const offset = Math.round(
        items[half].getBoundingClientRect().left - items[0].getBoundingClientRect().left
      );
      if (offset > 0) {
        track.style.setProperty('--tw', '-' + offset + 'px');
        track.style.animationDuration = Math.round(offset / 80) + 's';
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  /* ---------- HERO STAT COUNTERS (data-count) ---------- */
  const statRefs = useRef([]);
  useEffect(() => {
    const counters = statRefs.current.filter(Boolean);
    if (!counters.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = +el.dataset.count;
        const suffix = el.dataset.suffix;
        const dur = 1800;
        const start = performance.now();
        function tick(now) {
          const p = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 4);
          el.textContent = Math.floor(ease * target) + suffix;
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target + suffix;
        }
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  /* ---------- STAGGER CARDS ---------- */
  useEffect(() => {
    document.querySelectorAll('#worksGrid .work-card').forEach((c, i) => {
      c.style.animationDelay = (i * 0.08) + 's';
    });
    document.querySelectorAll('.founder-grid .f-card').forEach((c, i) => {
      c.style.transitionDelay = (i * 0.1) + 's';
    });
  }, []);

  /* ---------- FILTER TABS — Best Work grid ---------- */
  const [worksFilter, setWorksFilter] = useState('all');
  const filteredWorks = worksFilter === 'all' ? WORKS : WORKS.filter((w) => w.cats.split(',').includes(worksFilter));

  /* ---------- FILTER TABS — Our Creative Portfolio grid ---------- */
  const [creativeFilter, setCreativeFilter] = useState('all');
  const filteredCaseStudies = creativeFilter === 'all' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.cats.split(',').includes(creativeFilter));

  /* ---------- JOURNEY TIMELINE — scroll-spy + progress fill + smooth scroll ---------- */
  const [activeMilestone, setActiveMilestone] = useState('groundwork');
  const milestoneRefs = useRef({});
  const journeyTimelineRef = useRef(null);
  const journeyRailFillRef = useRef(null);

  useEffect(() => {
    const milestones = Object.values(milestoneRefs.current).filter(Boolean);
    if (!milestones.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveMilestone(entry.target.dataset.milestone);
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    milestones.forEach((m) => observer.observe(m));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fill = journeyRailFillRef.current;
    const timeline = journeyTimelineRef.current;
    function updateFill() {
      if (!fill || !timeline || window.innerWidth <= 900) return;
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height - vh * 0.4;
      const passed = (vh * 0.5) - rect.top;
      const pct = Math.min(100, Math.max(0, total > 0 ? (passed / total) * 100 : 0));
      fill.style.height = pct + '%';
    }
    window.addEventListener('scroll', updateFill, { passive: true });
    window.addEventListener('resize', updateFill);
    updateFill();
    return () => {
      window.removeEventListener('scroll', updateFill);
      window.removeEventListener('resize', updateFill);
    };
  }, []);

  const handleRailClick = (e, key) => {
    e.preventDefault();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = milestoneRefs.current[key];
    if (!target) return;
    const y = target.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="portfolio-page">
      <main>

        {/* HERO */}
        <section id="port-hero">
          <div className="port-hero-bg">
            <div className="orb1"></div>
            <div className="orb2"></div>
          </div>
          <div className="hero-layout">
            <div className="hero-inner">
              <div className="hero-eyebrow">
                <span className="pulse-dot"></span>
                Our Portfolio
              </div>
              <h1 className="hero-heading">
                <span className="line1">Our Work.</span>
                <span className="line2">Loved by Clients.</span>
              </h1>
              <p className="hero-sub-text">
                A decade of campaigns, brand identities, and digital experiences crafted in Goa trusted by businesses across India and beyond.
              </p>
              <div className="hero-stats">
                {HERO_STATS.map((s, i) => (
                  <React.Fragment key={s.label}>
                    <div className="stat-item">
                      <span
                        className="stat-num"
                        data-count={s.count}
                        data-suffix={s.suffix}
                        ref={(el) => { statRefs.current[i] = el; }}
                      >0</span>
                      <span className="stat-label">{s.label}</span>
                    </div>
                    <div className="stat-divider"></div>
                  </React.Fragment>
                ))}
                <div className="stat-item">
                  <span className="stat-num">4.9<i className="ri-star-fill" style={{ fontSize: '1.5rem', color: 'inherit', verticalAlign: 'middle' }}></i></span>
                  <span className="stat-label">Google Rating</span>
                </div>
              </div>
              <div className="hero-btns">
                <Link to="/connect" className="btn-primary">Start a Project <i className="ri-arrow-right-line"></i></Link>
              </div>
            </div>
            <div className="hero-img-box">
              <div className="hero-logos-wall" id="heroLogosWall">
                <div className="hlw-col hlw-col-up">
                  {[...HERO_LOGOS_COL1, ...HERO_LOGOS_COL1].map((logo, i) => (
                    <div className="hlw-item" key={i} aria-hidden={i >= HERO_LOGOS_COL1.length || undefined}>
                      <img src={logo.src} alt={i < HERO_LOGOS_COL1.length ? logo.alt : ''} loading="lazy" />
                    </div>
                  ))}
                </div>
                <div className="hlw-col hlw-col-down">
                  {[...HERO_LOGOS_COL2, ...HERO_LOGOS_COL2].map((logo, i) => (
                    <div className="hlw-item" key={i} aria-hidden={i >= HERO_LOGOS_COL2.length || undefined}>
                      <img src={logo.src} alt={i < HERO_LOGOS_COL2.length ? logo.alt : ''} loading="lazy" />
                    </div>
                  ))}
                </div>
                <div className="hlw-col hlw-col-up">
                  {[...HERO_LOGOS_COL3, ...HERO_LOGOS_COL3].map((logo, i) => (
                    <div className="hlw-item" key={i} aria-hidden={i >= HERO_LOGOS_COL3.length || undefined}>
                      <img src={logo.src} alt={i < HERO_LOGOS_COL3.length ? logo.alt : ''} loading="lazy" />
                    </div>
                  ))}
                </div>
                <div className="hero-logos-fade hero-logos-fade-top"></div>
                <div className="hero-logos-fade hero-logos-fade-bottom"></div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee-strip">
          <div className="marquee-track" id="marqueeTrack" ref={marqueeTrackRef}>
            {MARQUEE_ITEMS.map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>

        {/* PORTFOLIO WORKS */}
        <section className="port-section" id="port-works">
          <div className="sr">
            <span className="sec-eyebrow"> Best Work</span>
            <h2 className="sec-heading">2017 &ndash; <em>Present</em></h2>
            <p className="sec-sub">Our finest campaigns, identities, and digital products a decade of creative excellence from Goa.</p>
          </div>

          <div className="filter-bar sr">
            {WORK_FILTERS.map((f) => (
              <button
                key={f.filter}
                className={`filter-btn${worksFilter === f.filter ? ' active' : ''}`}
                data-filter={f.filter}
                onClick={() => setWorksFilter(f.filter)}
              >
                <span>{f.label}</span>
              </button>
            ))}
          </div>

          <div className="works-grid" id="worksGrid">
            {filteredWorks.map((w) => {
              const inner = (
                <div className="work-card">
                  <div className="work-img">
                    <div className={`work-img-inner ${w.bgClass}`}><img src={w.img} alt={w.imgAlt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                    {w.yearMarker && <span className="year-marker">{w.yearMarker}</span>}
                    <div className="work-overlay">
                      <span className="overlay-tag">{w.overlayIcon && <i className={w.overlayIcon}></i>} {w.overlayTag}</span>
                      <div className="overlay-title">{w.overlayTitle}</div>
                      <span className="overlay-cta">View Project <i className="ri-arrow-right-line"></i></span>
                    </div>
                    <div className="work-badge"><i className="ri-arrow-right-up-line"></i></div>
                  </div>
                  <div className="work-body">
                    <div className="work-year">{w.workYear}</div>
                    <div className="work-title">{w.workTitle}</div>
                    <div className="work-desc">{w.workDesc}</div>
                    <div className="work-tags">{w.tags.map((t) => <span className="wtag" key={t}>{t}</span>)}</div>
                  </div>
                </div>
              );
              return w.href ? (
                <a className="wcard" data-cats={w.cats} href={w.href} target="_blank" rel="noopener noreferrer" key={w.workTitle}>
                  {inner}
                </a>
              ) : (
                <div className="wcard" data-cats={w.cats} key={w.workTitle}>
                  {inner}
                </div>
              );
            })}
          </div>
        </section>

        {/* OUR JOURNEY — interactive scrolling timeline */}
        <section className="port-section alt" id="port-founders">
          <div className="sr" style={{ marginBottom: 40 }}>
            <span className="sec-eyebrow"> Our Journey</span>
            <h2 className="sec-heading">From First Sketch<br /><em>to Studio.</em></h2>
            <p className="sec-sub"> A decade-plus of milestones, from freelance beginnings to a full creative agency serving 350+ brands.</p>
          </div>

          <div className="journey-timeline" ref={journeyTimelineRef}>
            <nav className="journey-rail" id="journeyRail" aria-label="Company timeline">
              <div className="journey-rail-line"><span className="journey-rail-fill" id="journeyRailFill" ref={journeyRailFillRef}></span></div>
              {JOURNEY_MILESTONES.map((m) => (
                <a
                  key={m.key}
                  href={`#milestone-${m.key}`}
                  className={`journey-rail-item${activeMilestone === m.key ? ' active' : ''}`}
                  data-milestone={m.key}
                  aria-current={activeMilestone === m.key ? 'true' : undefined}
                  onClick={(e) => handleRailClick(e, m.key)}
                >
                  <span className="journey-rail-dot"></span><span className="journey-rail-label">{m.railLabel}</span>
                </a>
              ))}
            </nav>

            <div className="journey-milestones">

              {/* MILESTONE 1 — 2013-2016: The Groundwork */}
              <article
                className="journey-milestone sr"
                id="milestone-groundwork"
                data-milestone="groundwork"
                ref={(el) => { milestoneRefs.current.groundwork = el; }}
              >
                <div className="journey-milestone-head">
                  <span className="journey-year">{JOURNEY_MILESTONES[0].year}</span>
                  <h3 className="journey-title">{JOURNEY_MILESTONES[0].title}</h3>
                  <p className="journey-desc"><em></em> {JOURNEY_MILESTONES[0].desc}</p>
                </div>

                {/* ANKITH KEDAR */}
                <div className="founder-block">
                  <div className="sr" style={{ marginBottom: 28 }}>
                    <span className="sec-eyebrow"> Before Flashlab</span>
                    <h2 className="sec-heading"><em>2013 &ndash; 2016</em></h2>
                    <p className="sec-sub">Where it all started.</p>
                  </div>

                  <div className="founder-row sr">
                    <div className="founder-portrait-sm">
                      <img src="images/ankith-team-portrait-1.jpg" alt="Ankith Kedar" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 1 }} />
                    </div>
                    <div className="founder-info-compact">
                      <div className="founder-header">
                        <div className="founder-name-sm">Ankith<br />Kedar</div>
                        <div className="founder-badge-sm"><i className="ri-award-line"></i> Creative Director &amp; Brand Strategist</div>
                      </div>
                      <div className="founder-role-sm">Founder &middot; Creative Director &middot; Brand Strategist</div>
                      <p className="founder-bio-sm">Before Flashlab, Ankith worked across design, branding and independent creative projects, shaping the visual thinking and creative approach that would later define the agency.</p>
                      <div className="founder-meta-row">
                        <div className="founder-meta-item"><i className="ri-calendar-check-line"></i> Since 2013</div>
                        <div className="founder-meta-item"><i className="ri-map-pin-2-line"></i> Margao, Goa</div>
                        <div className="founder-meta-item"><i className="ri-palette-line"></i> Brand &amp; Visual Design</div>
                      </div>
                    </div>
                  </div>

                  <div className="founder-works-label sr"><span>Selected Early Works &middot; 2013&ndash;2016</span></div>
                  <div className="founder-grid sr">
                    {ANKITH_WORKS.map((w) => (
                      <div className="f-card" key={w.title}>
                        <div className={`f-img ${w.bgClass}`}><img src={w.img} alt={w.alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                        <div className="f-body">
                          <div className="f-year">{w.year}</div>
                          <div className="f-title">{w.title}</div>
                          <div className="f-cat">{w.cat}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="founder-divider">
                  <div className="founder-divider-icon"><i className="ri-heart-line"></i></div>
                </div>

                {/* ANURAJ KEDAR */}
                <div className="founder-block">
                  <div className="sr" style={{ marginBottom: 28 }}>
                    <span className="sec-eyebrow"> Co-Founder's Work</span>
                    <h2 className="sec-heading"><em>Early Highlights</em></h2>
                    <p className="sec-sub">The technical and strategic mind behind Flashlab's digital offering from code to campaigns.</p>
                  </div>

                  <div className="founder-row reverse sr">
                    <div className="founder-portrait-sm">
                      <img src="images/anuraj-team-portrait.jpg" alt="Anuraj Kedar" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 1 }} />
                    </div>
                    <div className="founder-info-compact">
                      <div className="founder-header">
                        <div className="founder-name-sm">Anuraj<br />Kedar</div>
                        <div className="founder-badge-sm"><i className="ri-code-s-slash-line"></i> Digital Strategy &amp; Development Lead</div>
                      </div>
                      <div className="founder-role-sm">Co-Founder &middot; Digital Strategist &middot; Dev Lead</div>
                      <p className="founder-bio-sm">Before Flashlab grew into a full service agency, Anuraj worked across web development, SEO, digital advertising and growth strategy, building the technical and performance driven side of the business.</p>
                      <div className="founder-meta-row">
                        <div className="founder-meta-item"><i className="ri-calendar-check-line"></i> Since 2014</div>
                        <div className="founder-meta-item"><i className="ri-map-pin-2-line"></i> Margao, Goa</div>
                        <div className="founder-meta-item"><i className="ri-code-line"></i> Digital,Web &amp; Growth</div>
                      </div>
                    </div>
                  </div>

                  <div className="founder-works-label sr"><span>Selected Early Works &middot; 2014&ndash;2016</span></div>
                  <div className="founder-grid sr">
                    {ANURAJ_WORKS.map((w) => (
                      <div className="f-card" key={w.title}>
                        <div className={`f-img ${w.bgClass}`} style={w.imgStyle}><img src={w.img} alt={w.alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                        <div className="f-body">
                          <div className="f-year">{w.year}</div>
                          <div className="f-title">{w.title}</div>
                          <div className="f-cat">{w.cat}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>

              {/* MILESTONES 2-5 */}
              {JOURNEY_MILESTONES.slice(1).map((m) => (
                <article
                  key={m.key}
                  className="journey-milestone sr"
                  id={`milestone-${m.key}`}
                  data-milestone={m.key}
                  ref={(el) => { milestoneRefs.current[m.key] = el; }}
                >
                  <div className="journey-milestone-head">
                    <span className="journey-year">{m.year}</span>
                    <h3 className="journey-title">{m.title}</h3>
                    <p className="journey-desc"><em></em> {m.desc}</p>
                  </div>
                  <div className="journey-highlight">
                    <div className="journey-highlight-icon"><i className={m.highlightIcon}></i></div>
                    <div className="journey-highlight-text">{m.highlightText}</div>
                  </div>
                  {m.key === 'today' && (
                    <div className="journey-stats">
                      {JOURNEY_STATS.map((s, i) => (
                        <React.Fragment key={s.label}>
                          <div className="journey-stat"><span className="journey-stat-num">{s.num}</span><span className="journey-stat-label">{s.label}</span></div>
                          {i < JOURNEY_STATS.length - 1 && <div className="journey-stat-divider"></div>}
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </article>
              ))}

            </div>
          </div>
        </section>

        {/* SOCIAL PROOF */}
        <section className="port-section" id="port-social">
          <div className="proof-intro sr">
            <span className="sec-eyebrow"> Out in the World</span>
            <h2 className="sec-heading">Beyond The Website<br /><em>Find Us Out There.</em></h2>
            <p className="sec-sub">More work, more stories and what people have to say about working with us.</p>
          </div>
          <div className="proof-grid">
            {PROOF_PANELS.map((p) => (
              <a href={p.href} target="_blank" rel="noopener" className="proof-panel sr" style={{ transitionDelay: p.delay }} key={p.platform}>
                <div className="proof-header">
                  <div className={`proof-icon-wrap ${p.iconWrap}`}><i className={p.icon}></i></div>
                  <div>
                    <div className="proof-platform">{p.platform}</div>
                  </div>
                </div>
                <div className="proof-divider"></div>
                <p className="proof-desc">{p.desc}</p>
              </a>
            ))}
          </div>

          {/* CASE STUDIES */}
          <div className="proof-intro sr" id="port-creative-portfolio" style={{ marginTop: 64 }}>
            <span className="sec-eyebrow"> Deep Dives</span>
            <h2 className="sec-heading">OUR CREATIVE<br /><em>PORTFOLIO</em></h2>
            <p className="sec-sub">A closer look at the strategy, process, and results behind a few of our favourite projects.</p>
          </div>

          <div className="filter-bar sr">
            {CREATIVE_FILTERS.map((f) => (
              <button
                key={f.filter}
                className={`filter-btn${creativeFilter === f.filter ? ' active' : ''}`}
                data-filter={f.filter}
                onClick={() => setCreativeFilter(f.filter)}
              >
                <span>{f.label}</span>
              </button>
            ))}
          </div>

          <div className="works-grid" id="worksGrid">
            {filteredCaseStudies.map((c) => (
              <div className="wcard" data-cats={c.cats} key={c.workTitle}>
                <a href={c.href} className="overlay-cta">
                  <div className="work-card">
                    <div className="work-img">
                      <div className={`work-img-inner ${c.bgClass}`}>
                        <img src={c.img} alt={c.imgAlt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div className="work-overlay">
                        <span className="overlay-tag">{c.overlayTag}</span>
                        <div className="overlay-title">{c.overlayTitle}</div>
                      </div>
                      <div className="work-badge"><i className="ri-arrow-right-up-line"></i></div>
                    </div>
                    <div className="work-body">
                      <div className="work-year">{c.workYear}</div>
                      <div className="work-title">{c.workTitle}</div>
                      <div className="work-desc">{c.workDesc}</div>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* CTA Band */}
          <div className="cta-band sr" style={{ transitionDelay: '.1s' }}>
            <h2>GOT SOMETHING IN MIND?<br /><em>LET'S TURN INTO SOMETHING BIG.</em></h2>
            <p>From first thought to final execution, let&rsquo;s build work people remember.</p>
            <div className="cta-band-btns">
              <Link to="/connect" className="btn-primary">Start a Project <i className="ri-arrow-right-line"></i></Link>
              <a href="case-studies.html" className="btn-ghost">Browse Case Studies <i className="ri-article-line"></i></a>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
