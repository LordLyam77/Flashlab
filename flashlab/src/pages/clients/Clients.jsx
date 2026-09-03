import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Clients.css';

/* ============================================================
   STATIC DATA — transcribed from clients.html / js/pages/clients.js
   ============================================================ */

const MARQUEE_ITEMS = [
  'BRANDING',
  'WEB DEV',
  'SOCIAL MEDIA',
  'SEO & GROWTH',
  'DIGITAL ADS',
  'PHOTOGRAPHY',
  'VIDEO PRODUCTION',
  'ANIMATION',
  'OUTDOOR & PRINT',
];

const STORY_ITEMS = [
  { src: '/images/27 June 2025 (Hiring Creative - Story Size ) - Caravela.jpg.jpeg', alt: 'Caravela Story', delay: '0s', fallback: 'linear-gradient(135deg,#1a0a0a,#4a2a2a)' },
  { src: '/images/valentine offer story - 17 jan.jpg.jpeg', alt: 'Papiillon Story', delay: '0.07s', fallback: 'linear-gradient(135deg,#0a1a0a,#2a4a2a)' },
  { src: '/images/Origin-Mosaic Art Workshop Story Size 03 Feb 2026.jpg.jpeg', alt: 'Origin Story', delay: '0.14s', fallback: 'linear-gradient(135deg,#0a0a1a,#2a2a4a)' },
  { src: '/images/Independence Creative - Deck88.jpg.jpg', alt: 'Gandhi Jayanti Story', delay: '0.21s', fallback: 'linear-gradient(135deg,#1a0a00,#4a2a00)' },
  { src: '/images/28 May 2025 (Eid Greeting - Story) Robins Ark.jpg.jpeg', alt: 'Robins Ark Diwali Story', delay: '0.28s', fallback: 'linear-gradient(135deg,#1a0a00,#5a3a00)' },
];

const FEED_ITEMS = [
  { src: '/images/feed1.jpeg', alt: 'Feed Design 1', delay: '0s', fallback: 'linear-gradient(135deg,#1a1a2e,#16213e)' },
  { src: '/images/feed2.PNG', alt: 'Feed Design 2', delay: '0.08s', fallback: 'linear-gradient(135deg,#0f3460,#533483)' },
  { src: '/images/feed3.jpeg', alt: 'Feed Design 3', delay: '0.16s', fallback: 'linear-gradient(135deg,#1a0a0a,#4a1a00)' },
  { src: '/images/feed4.PNG', alt: 'Feed Design 4', delay: '0.24s', fallback: 'linear-gradient(135deg,#0a1a0a,#1a4a1a)' },
];

const GRAPHIC_TABS = [
  { key: 'brand-identity', tabIcon: 'ri-palette-fill', tabLabel: 'Brand Identity', title: 'Brand Identity Design', desc: 'Logos, color systems, typography, and visual language — cohesive identities built to leave a lasting mark.', bg: 'linear-gradient(135deg, #0a1f0a 0%, #155a15 50%, #1f7a1f 100%)', iconColor: 'rgba(168,232,50,0.5)' },
  { key: 'print-collateral', tabIcon: 'ri-printer-fill', tabLabel: 'Print Collateral', title: 'Print Collateral Design', desc: 'Brochures, flyers, business cards, and marketing materials — designed to impress in the physical world.', bg: 'linear-gradient(135deg, #1a0505 0%, #7f1d1d 60%, #991b1b 100%)', iconColor: 'rgba(252,165,165,0.5)' },
  { key: 'outdoor-ads', tabIcon: 'ri-megaphone-fill', tabLabel: 'Outdoor Ads', title: 'Outdoor Advertising', desc: 'Hoardings, banners, bus shelters, and transit ads — bold creatives that command attention at scale.', bg: 'linear-gradient(135deg, #1a1a00 0%, #7a6a00 60%, #a89000 100%)', iconColor: 'rgba(253,224,71,0.5)' },
  { key: 'menu-design', tabIcon: 'ri-restaurant-2-fill', tabLabel: 'Menu Design', title: 'Menu & F&B Design', desc: 'Restaurant and café menus, drink lists, and F&B marketing — designed to delight and upsell.', bg: 'linear-gradient(135deg, #0a0a1a 0%, #1e3a8a 60%, #2563eb 100%)', iconColor: 'rgba(147,197,253,0.5)' },
  { key: 'product-packaging', tabIcon: 'ri-gift-fill', tabLabel: 'Product Packaging', title: 'Product Packaging Design', desc: 'Packaging systems that stand out on shelf — structural design, labels, and unboxing experiences that convert.', bg: 'linear-gradient(135deg, #1a0a1a 0%, #7e22ce 60%, #9333ea 100%)', iconColor: 'rgba(216,180,254,0.5)' },
  { key: 'ui-ux', tabIcon: 'ri-layout-masonry-fill', tabLabel: 'UI / UX Design', title: 'UI / UX Interface Design', desc: 'Web and app interfaces designed with precision — wireframes, prototypes, and pixel-perfect final designs.', bg: 'linear-gradient(135deg, #001a1a 0%, #0e7490 60%, #0891b2 100%)', iconColor: 'rgba(103,232,249,0.5)' },
];

const MEDIA_ITEMS = [
  { src: 'https://www.youtube.com/embed/-6RnEd5wqaw', title: 'Mystras Assagao Property Shoot', chipIcon: 'ri-film-fill', delay: '0s' },
  { src: 'https://www.youtube.com/embed/pYqtiK4YCnw', title: 'Pipa Bella Fashion Film', chipIcon: 'ri-video-fill', delay: '0.1s' },
  { src: 'https://www.youtube.com/embed/ySfFXkFDbiI', title: 'Ashely & Melita Wedding Promo', chipIcon: 'ri-instagram-fill', delay: '0.2s' },
  { src: 'https://www.youtube.com/embed/8oaB_G1o2zE', title: 'Cyrus Berne - Shape of You Cover', chipIcon: 'ri-calendar-event-fill', delay: '0.3s' },
  { src: 'https://www.youtube.com/embed/7nO9kYs-dZE', title: 'The Southern Deck', chipIcon: 'ri-magic-fill', delay: '0.4s' },
];

const TESTIMONIALS = [
  { href: 'https://share.google/12SKUPAO9LJvpC0LB', quote: 'This guys do some amazing creative work.', avatarBg: '#a8e832', initials: 'BG', name: 'BIOMEDTRON Goa' },
  { href: 'https://share.google/YVQT4x7dC5xI81MC4', quote: 'Brilliant and creativity work! Highly recommended!', avatarBg: '#7c3aed', initials: 'RA', name: 'Rishabh Angle' },
  { href: 'https://share.google/7hYvZLhbL0zk8rXCu', quote: 'The team and their work, everything is spot on.', avatarBg: '#0891b2', initials: 'TD', name: 'Tinishya Dsouza' },
  { href: 'https://share.google/uSHbRrVKFdda1zq06', quote: 'Brilliant and creative work. Undoubtedly, the best in Goa.', avatarBg: '#15803d', initials: 'ML', name: 'Mayank Lotlikar' },
  { href: 'https://share.google/nzM4sdpK2ReYlVaiF', quote: 'Best place to grow your business and help it reach the maximum audience. Professional people Professional work.', avatarBg: '#b45309', initials: 'CS', name: 'Chirag Sawant' },
  { href: 'https://share.google/27XciGzXoyGrVyUAk', quote: 'Positive, Responsiveness, Quality, Professionalism, Value', avatarBg: '#be185d', initials: 'DV', name: 'Dan Vaz' },
];

/* Brand partner logos — transcribed 1:1 from the #logosGrid markup
   in clients.html (commented-out entries in the source are omitted,
   since they never rendered on the live page either). */
const LOGOS = [
  { src: '/images/logos/caliber2.png', alt: 'Caliber Cafe', name: 'Caliber' },
  { src: '/images/logos/Caravel-Logo.png', alt: 'Caravela', name: 'Caravela' },
  { src: "/images/logos/Club-Rickys-Logo.png", alt: "Club Ricky's", name: "Ricky's" },
  { src: '/images/logos/avtar-kitchen.png', alt: 'Avtar Kitchen Bar', name: 'Avtar' },
  { src: '/images/logos/caeiro.png', alt: 'Caeiro', name: 'Caeiro' },
  { src: '/images/logos/cali-logo.png', alt: 'Cali', name: 'Cali' },
  { src: '/images/logos/Holi-Dhun.png', alt: 'Holi Dhun', name: 'Holi Dhun', className: 'white-to-dark' },
  { src: '/images/logos/Akshay green.png', alt: 'Akshay', name: 'Akshay', className: 'white-to-dark' },
  { src: '/images/logos/Crafted-Couches.png', alt: 'Crafted Couches', name: 'Crafted Couches' },
  { src: '/images/logos/Fomento-Reality.png', alt: 'Fomento Reality', name: 'Fomento' },
  { src: '/images/logos/Hide-Expo.png', alt: 'Hide Expo', name: 'Hide Expo' },
  { src: '/images/logos/truly belgian.jpg', alt: 'Truly belgian', name: 'KOA Global' },
  { src: '/images/logos/labarca.png', alt: 'La Barraca', name: 'La Barraca' },
  { src: '/images/logos/Latin-Quarter-blue.png', alt: 'Latin Quarter', name: 'Latin Quarter' },
  { src: '/images/logos/noorbridals.png', alt: 'NB', name: 'NB' },
  { src: '/images/logos/Papiillon-Logo.png', alt: 'Papiillon', name: 'Papiillon' },
  { src: "/images/logos/pedros.png", alt: "Pedro's", name: "Pedro's" },
  { src: '/images/logos/tikibab-final.png', alt: 'Yellow', name: 'Yellow' },
  { src: '/images/logos/reginaldo(whitte).png', alt: 'Reginaldo Connect', name: 'Reginaldo' },
  { src: '/images/logos/Robins-Ark(logo).png', alt: 'Robins Ark', name: 'Robins Ark' },
  { src: '/images/logos/Southern-cost.png', alt: 'Southern Coast', name: 'Southern Coast' },
  { src: '/images/logos/kingfisher.jpg', alt: 'Armond', name: 'Armond' },
  { src: '/images/logos/babs hideout.png', alt: 'Babs Hideout', name: 'Babs Hideout' },
  { src: '/images/logos/backyard.png', alt: 'The Backyard Project', name: 'The Backyard Project' },
  { src: '/images/logos/bakeshop.png', alt: 'The Vintage Bakeshop', name: 'The Vintage Bakeshop' },
  { src: '/images/logos/stranger_and_sons.png', alt: 'Bastil', name: 'Bastil' },
  { src: '/images/logos/friday live.jpg', alt: 'Boltshift', name: 'Boltshift' },
  { src: '/images/logos/Car-Glaze-black-bg.png', alt: 'Car Glaze', name: 'Car Glaze' },
  { src: '/images/logos/southern_deck.png', alt: 'Cloud Watch', name: 'Cloude Watch' },
  { src: '/images/logos/colvaplaza.png', alt: 'Colva', name: 'Colva' },
  { src: '/images/logos/Deltin-Casino.png', alt: 'Deltin Casino', name: 'Deltin Casino' },
  { src: '/images/logos/strobe.jpeg', alt: 'Digit', name: 'Digit' },
  { src: '/images/logos/hospitality AQ.jpeg', alt: 'Diligent', name: 'Diligent', className: 'dark-invert' },
  { src: '/images/logos/Dwarka.png', alt: 'Dwarka', name: 'Dwarka' },
  { src: '/images/logos/ewater.png', alt: 'E-Water', name: 'E-Water' },
  { src: '/images/logos/fc-goa.png', alt: 'FC Goa', name: 'FC Goa' },
  { src: '/images/logos/forca goa.jpeg', alt: 'Fifth Flour', name: 'Fifth Flour' },
  { src: '/images/logos/gen.png', alt: 'Gen', name: 'Gen' },
  { src: '/images/logos/ghaas phoos.png', alt: 'Ghaas Phoos', name: 'Ghaas Phoos' },
  { src: '/images/logos/heineken.png', alt: 'Heineken Krank Goa', name: 'Heineken Krank Goa' },
  { src: '/images/logos/magzika.png', alt: 'Magzika', name: 'Magzika' },
  { src: "/images/logos/mikes place white.png", alt: "Mike's", name: "Mike's" },
  { src: '/images/logos/theorigin.png', alt: 'The Origin', name: 'The Origin' },
  { src: '/images/logos/Papiillon-Logo.png', alt: 'Papiillon', name: 'Papiillon' },
  { src: '/images/logos/patisserie.png', alt: 'Patisserie', name: 'Patisserie' },
  { src: '/images/logos/Permaguard-final - Edited.png', alt: 'Permaguard India', name: 'Permaguard India' },
  { src: '/images/logos/Pipa-Bela.png', alt: 'Pipa Bela', name: 'Pipa Bella' },
  { src: '/images/logos/the red ginger.png', alt: 'Red Ginger', name: 'Red Ginger' },
  { src: '/images/logos/severos.png', alt: 'Severos', name: 'Severos' },
  { src: '/images/logos/Surf-house-logo.png', alt: 'Surf House', name: 'Surf House' },
  { src: '/images/logos/tataki.png', alt: 'Tataki', name: 'Tataki' },
  { src: '/images/logos/tikibab-final.png', alt: 'Tikibab', name: 'Tikibab' },
  { src: '/images/logos/tulum.png', alt: 'Tulum', name: 'Tulumi' },
  { src: '/images/logos/YU hotel.png', alt: 'YU Hotel', name: 'YU Hotel' },
  { src: '/images/logos/EdgeWater.png', alt: 'Edge Water', name: 'EdgeWater' },
  { src: '/images/logos/BAY.jpg', alt: 'Armond', name: 'Armond' },
  { src: '/images/logos/CLOVER.png', alt: 'Armond', name: 'Armond' },
  { src: '/images/logos/FlyingFriday.png', alt: 'Armond', name: 'Armond' },
  { src: '/images/logos/Fred Dsouza.png', alt: 'Armond', name: 'fred' },
  { src: '/images/logos/HOMEFIRST.png', alt: 'Armond', name: 'homefirst' },
  { src: '/images/logos/hungover.png', alt: 'Armond', name: 'hungover' },
  { src: '/images/logos/KAMAT.jpg', alt: 'Armond', name: 'kamat' },
  { src: '/images/logos/MAYFAIR.png', alt: 'Armond', name: 'mayfair' },
  { src: '/images/logos/MIDDLE Finger.png', alt: 'Armond', name: 'middle finger' },
  { src: '/images/logos/MILLIONHAIR.jpg', alt: 'Armond', name: 'million hair' },
  { src: '/images/logos/NB.png', alt: 'Armond', name: 'nb' },
  { src: '/images/logos/parashoot.png', alt: 'Armond', name: 'parashoot' },
  { src: '/images/logos/RADISSON.png', alt: 'Armond', name: 'radisson' },
  { src: '/images/logos/SATIWA.png', alt: 'Armond', name: 'satiwa' },
  { src: '/images/logos/SINQ.jpg', alt: 'Armond', name: 'sinq' },
  { src: '/images/logos/SOCHI Beach.png', alt: 'Armond', name: 'sochi' },
  { src: '/images/logos/sunschool.png', alt: 'Armond', name: 'sunschool' },
  { src: '/images/logos/The Beach House (  Brown & White Option ).png.png', alt: 'Armond', name: 'beach house' },
  { src: '/images/logos/TITO.png', alt: 'Armond', name: 'tito' },
  { src: '/images/logos/white.png', alt: 'Armond', name: 'white' },
  { src: '/images/logos/aadhvay.jpeg', alt: 'Aadhvay', name: 'Aadhvay' },
  { src: '/images/logos/adineo distillerirs.png', alt: 'adineo', name: 'adineo' },
  { src: '/images/logos/barefeet easter.jpeg', alt: 'barefeet', name: 'Barefeet' },
  { src: '/images/logos/bash bishtro.jpeg', alt: 'bash', name: 'bash' },
  { src: '/images/logos/Bliss villa.png', alt: 'bliss', name: 'Bliss' },
  { src: '/images/logos/Blue Haven Goa.png', alt: 'Blue heaven', name: 'Blue Heaven' },
  { src: '/images/logos/boca loca.jpg', alt: 'Boca loca', name: 'Boca loca' },
  { src: '/images/logos/borecha.png', alt: 'Borecha', name: 'Borecha' },
  { src: '/images/logos/bullfrog.jpeg', alt: 'Bullfrog', name: 'Bullfrog' },
  { src: '/images/logos/CAMRON.png', alt: 'Blue cameron', name: 'Camron' },
  { src: '/images/logos/Carina beach resort.png', alt: 'Carina', name: 'Carina beach resort' },
  { src: '/images/logos/cocoleni.jpeg', alt: 'Coco Leni', name: 'Coco Leni' },
  { src: '/images/logos/dempo college.png', alt: 'Dempo college', name: 'Dempo college' },
  { src: '/images/logos/EBS.png', alt: 'ebs', name: 'ebs' },
  { src: '/images/logos/Fairtrade.png', alt: 'fair trade', name: 'Fair Trade' },
  { src: '/images/logos/genora infotech.png', alt: 'genora infotech', name: 'Genora' },
  { src: '/images/logos/hive.jpeg', alt: 'hive', name: 'hive' },
  { src: '/images/logos/jamming goat.jpeg', alt: 'jamming goat', name: 'jamming goat' },
  { src: '/images/logos/Krank.png', alt: 'krank', name: 'krank' },
  { src: '/images/logos/kingcasino.png', alt: 'kings casino', name: 'kings casino' },
  { src: '/images/logos/myra.jpeg', alt: 'myra', name: 'myra' },
  { src: '/images/logos/Neuro-Space.webp', alt: 'neuro space', name: 'neuro space' },
  { src: '/images/logos/purple mint.jpeg', alt: 'purple mint', name: 'purple mint' },
  { src: '/images/logos/piccola roma.jpeg', alt: 'piccola', name: 'piccola' },
  { src: '/images/logos/QuickSandEvents.png', alt: 'quick sand', name: 'quick sand' },
  { src: '/images/logos/flamingos(new).jpeg', alt: 'flamingo', name: 'flamingo' },
  { src: '/images/logos/Soul Souffle.png', alt: 'soul souffle', name: 'soul souffle' },
  { src: '/images/logos/Thalassa.webp', alt: 'Thalassa', name: 'Thalassa' },
  { src: '/images/logos/CapeTownCafe.png', alt: 'cape town', name: 'cape town' },
  { src: '/images/logos/The Hangover.jpeg', alt: 'Hangover', name: 'Hangover' },
  { src: '/images/logos/The house of Hyderabad biryani.png', alt: 'he house of Hyderabad biryani', name: 'he house of Hyderabad biryani' },
  { src: '/images/logos/tinera stays.png', alt: 'tinera stays', name: 'tinera stays' },
  { src: '/images/logos/world of wine.png', alt: 'world of wine', name: 'world of wine' },
  { src: '/images/logos/Yacht  club goa.png', alt: 'Yacht club goa', name: 'Yacht club goa' },
  { src: '/images/logos/marriots.jpeg', alt: 'marriot', name: 'marriot' },
  { src: '/images/logos/ninety9production.png', alt: 'ninetypine', name: 'ninetynine' },
  { src: '/images/logos/Anoshka - Logo .png', alt: 'anoshka', name: 'anoshka' },
  { src: '/images/logos/masale-logo1.png', alt: 'masale', name: 'ninetynine' },
];

const MCTA_BUTTONS = [
  { href: '/portfolio', className: 'btn-red', label: 'View Case Studies', icon: 'ri-arrow-right-up-line' },
  { href: '/connect', className: 'btn-ghost', label: 'Start a Project', icon: 'ri-arrow-right-line' },
  { href: '/connect', className: 'btn-red', label: "Let's Build Together", icon: 'ri-arrow-right-up-line' },
  { href: '/about', className: 'btn-ghost', label: 'Our Story', icon: 'ri-arrow-right-line' },
];

const STARS = '★★★★★';

export default function Clients() {
  /* ------------------------------------------------------------
     SCROLL REVEAL — mirrors main.js's IntersectionObserver over
     .reveal/.reveal-left/.reveal-right elements on this page.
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
    const clones = originals.map((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
      return clone;
    });
    const raf = requestAnimationFrame(() => {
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
    return () => {
      cancelAnimationFrame(raf);
      clones.forEach((clone) => clone.remove());
    };
  }, []);

  /* ------------------------------------------------------------
     STORY / FEED IMAGE FALLBACK — mirrors the original inline
     onerror handlers that tint the card background on load failure.
     ------------------------------------------------------------ */
  const handleCardImgError = (e, gradient) => {
    e.currentTarget.parentElement.style.background = gradient;
  };

  /* ------------------------------------------------------------
     LOGO IMAGE FALLBACK — mirrors the original inline onerror
     handler that swaps a failed logo for a text label.
     ------------------------------------------------------------ */
  const handleLogoImgError = (e, name) => {
    e.target.style.display = 'none';
    e.target.parentNode.innerHTML = `<span class="logo-name">${name}</span>`;
  };

  /* ------------------------------------------------------------
     GRAPHIC DESIGN TABS — reimplements the IIFE in
     js/pages/clients.js as React state.
     ------------------------------------------------------------ */
  const [activeTab, setActiveTab] = useState('brand-identity');
  const activeTabData = GRAPHIC_TABS.find((t) => t.key === activeTab) || GRAPHIC_TABS[0];

  /* ------------------------------------------------------------
     TESTIMONIAL SLIDER — reimplements the IIFE in
     js/pages/clients.js: autoplay every 5s, wraps around,
     restarts the autoplay timer on any manual interaction.
     ------------------------------------------------------------ */
  const [testiIndex, setTestiIndex] = useState(0);
  const autoTimerRef = useRef(null);

  const goToTesti = (n) => {
    setTestiIndex(((n % TESTIMONIALS.length) + TESTIMONIALS.length) % TESTIMONIALS.length);
  };
  const startAuto = () => {
    clearInterval(autoTimerRef.current);
    autoTimerRef.current = setInterval(() => {
      setTestiIndex((cur) => (cur + 1) % TESTIMONIALS.length);
    }, 5000);
  };

  useEffect(() => {
    startAuto();
    return () => clearInterval(autoTimerRef.current);
  }, []);

  const handleTestiPrev = () => { goToTesti(testiIndex - 1); startAuto(); };
  const handleTestiNext = () => { goToTesti(testiIndex + 1); startAuto(); };
  const handleTestiDot = (i) => { goToTesti(i); startAuto(); };

  const testiTouchStartX = useRef(0);
  const handleTestiTouchStart = (e) => { testiTouchStartX.current = e.touches[0].clientX; };
  const handleTestiTouchEnd = (e) => {
    const diff = testiTouchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      goToTesti(diff > 0 ? testiIndex + 1 : testiIndex - 1);
      startAuto();
    }
  };

  /* ------------------------------------------------------------
     LOAD MORE LOGOS — reimplements the inline <script> at the
     bottom of clients.html that toggles the "collapsed" class
     and scrolls back to the grid when collapsing.
     ------------------------------------------------------------ */
  const [logosExpanded, setLogosExpanded] = useState(false);
  const logosGridRef = useRef(null);

  const handleLoadMoreLogos = () => {
    if (!logosExpanded) {
      setLogosExpanded(true);
    } else {
      setLogosExpanded(false);
      requestAnimationFrame(() => {
        const grid = logosGridRef.current;
        if (!grid) return;
        const y = grid.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: y, behavior: 'smooth' });
      });
    }
  };

  return (
    <div className="clients-page">
      {/* --------------------------------------
           PAGE HERO
      -------------------------------------- */}
      <section className="page-hero">
        <div className="hero-full-wrap">
          <div className="hero-full-bg"></div>
          <div className="hero-ghost-text">CLIENTS</div>
          <div className="hero-full-content">
            <div className="hero-full-left">
              <span className="hero-full-eyebrow">Brands We've Worked With</span>
              <h1 className="hero-full-heading">Our Creative <em>Partners</em></h1>
              <p className="hero-full-sub">
                A diverse family of brands from Goa's beloved local spots to national names who chose Flashlab Creative to build, grow, and tell their story.
              </p>
            </div>
          </div>
        </div>

        <div className="marquee-strip">
          <div className="marquee-track" ref={marqueeTrackRef}>
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------
           INSTAGRAM STORY SHOWCASE
      -------------------------------------- */}
      <section className="stories-section">
        <div className="wrap">
          <div className="sec-header centered reveal">
            <p className="sec-eyebrow">&mdash; Client Campaigns</p>
            <h2 className="sec-heading">Stories We Brought to<em> Life</em></h2>
            <p className="sec-sub">Real content we created for real brands stories that stopped the scroll.</p>
          </div>
          <div className="stories-grid">
            {STORY_ITEMS.map((item) => (
              <div className="story-card reveal" style={{ '--delay': item.delay }} key={item.src}>
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  onError={(e) => handleCardImgError(e, item.fallback)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------
           SOCIAL MEDIA FEED
      -------------------------------------- */}
      <section className="feed-section section">
        <div className="wrap">
          <div className="sec-header centered reveal">
            <p className="sec-eyebrow">&mdash; Social Media Marketing</p>
            <h2 className="sec-heading">Instagram Feed <em>Design</em></h2>
            <p className="sec-sub">Visually engaging feed designs crafted to elevate brand presence and drive real engagement.</p>
          </div>
          <div className="feed-grid">
            {FEED_ITEMS.map((item) => (
              <div className="feed-card reveal" style={{ '--delay': item.delay }} key={item.src}>
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  onError={(e) => handleCardImgError(e, item.fallback)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------
           GRAPHIC DESIGN
      -------------------------------------- */}
      <section className="graphic-section">
        <div className="graphic-header-bar">
          <div className="graphic-header-left reveal-left">
            <span className="sec-eyebrow">&mdash; Product Design &amp; Illustration</span>
            <h2>Graphic <em>Design</em><br />That Sells.</h2>
          </div>
          <div className="graphic-header-right reveal-right">
            <p>Crafting visual identities and print-ready assets that communicate your brand story with clarity and impact. From logos to full campaigns, we build design systems that scale.</p>
            <div className="graphic-tabs">
              {GRAPHIC_TABS.map((tab) => (
                <button
                  key={tab.key}
                  className={`graphic-tab${tab.key === activeTab ? ' active' : ''}`}
                  onClick={() => setActiveTab(tab.key)}
                >
                  {tab.tabLabel}
                </button>
              ))}
            </div>
            <Link to="/portfolio" className="btn-red">View Our Portfolio <i className="ri-arrow-right-up-line"></i></Link>
          </div>
        </div>

        <div className="graphic-showcase">
          {GRAPHIC_TABS.map((tab) => (
            <div
              key={tab.key}
              className={`graphic-showcase-fallback${tab.key === activeTab ? ' active' : ''}`}
              style={{ background: tab.bg }}
            >
              <i className={`${tab.tabIcon} graphic-showcase-fallback-icon`} style={{ color: tab.iconColor }}></i>
              <span className="graphic-showcase-fallback-label">{tab.tabLabel}</span>
            </div>
          ))}
          <div className="graphic-caption-bar">
            <div>
              <span className="graphic-caption-tag"><i className={activeTabData.tabIcon}></i> {activeTabData.tabLabel}</span>
              <div className="graphic-caption-title">{activeTabData.title}</div>
            </div>
            <div className="graphic-caption-desc">{activeTabData.desc}</div>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           BEHIND THE LENS
      -------------------------------------- */}
      <section className="media-section section">
        <div className="wrap">
          <div className="sec-header centered reveal">
            <p className="sec-eyebrow">&mdash; Our Creative Work</p>
            <h2 className="sec-heading">Behind The <em>Lens.</em></h2>
            <p className="sec-sub">Campaigns, shoots, and cinematic productions we've delivered for our clients.</p>
          </div>
          <div className="media-grid">
            {MEDIA_ITEMS.map((item) => (
              <div className="media-item reveal" style={{ '--delay': item.delay }} key={item.src}>
                <iframe
                  src={item.src}
                  title={item.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
                <span className="media-chip"><i className={item.chipIcon}></i> {item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------
           TESTIMONIALS
      -------------------------------------- */}
      <section className="testi-section section">
        <div className="wrap">
          <div className="sec-header centered reveal">
            <p className="sec-eyebrow">&mdash; What They Say</p>
            <h2 className="sec-heading">Good work gets <em>talked about.</em></h2>
            <p className="sec-sub">Straight from the people we've worked with.</p>
          </div>
          <div className="testi-slider-wrap reveal">
            <div style={{ overflow: 'hidden' }}>
              <div
                className="testi-slider"
                style={{ transform: `translateX(-${testiIndex * 100}%)` }}
                onTouchStart={handleTestiTouchStart}
                onTouchEnd={handleTestiTouchEnd}
              >
                {TESTIMONIALS.map((t) => (
                  <div className="testi-slide" key={t.href}>
                    <a
                      className="testi-card"
                      href={t.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: 'none', display: 'grid', gridTemplateColumns: 'auto 1fr auto' }}
                    >
                      <div className="testi-card-stripe"></div>
                      <div className="testi-card-body">
                        <div className="stars"><span className="star-rating">{STARS}</span></div>
                        <div className="quote-icon"><i className="ri-double-quotes-l"></i></div>
                        <p>{t.quote}</p>
                      </div>
                      <div className="testi-card-author">
                        <div className="testi-avatar" style={{ background: t.avatarBg }}>{t.initials}</div>
                        <strong>{t.name}</strong>
                        <span>Google Review <i className="ri-external-link-line" style={{ fontSize: '0.7rem' }}></i></span>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
            </div>
            <div className="testi-controls">
              <button className="testi-btn" aria-label="Previous" onClick={handleTestiPrev}>
                <i className="ri-arrow-left-line"></i>
              </button>
              <div className="testi-dots">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.href}
                    className={`testi-dot${i === testiIndex ? ' active' : ''}`}
                    onClick={() => handleTestiDot(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                  ></button>
                ))}
              </div>
              <button className="testi-btn" aria-label="Next" onClick={handleTestiNext}>
                <i className="ri-arrow-right-line"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           BRAND LOGOS
      -------------------------------------- */}
      <section className="logos-section" id="brand-partners">
        <div className="wrap">
          <div className="sec-header centered reveal">
            <p className="sec-eyebrow">&mdash; Our Brand Partners</p>
            <h2 className="sec-heading">Brands We've <em>Collaborated with</em></h2>
            <p className="sec-sub">From Goa-grown names to businesses across India, these are some of the brands we've partnered with along the way.</p>
          </div>
          <div
            className={`logos-free-grid reveal${logosExpanded ? '' : ' collapsed'}`}
            ref={logosGridRef}
          >
            {LOGOS.map((logo, i) => (
              <div className={`logo-free-item${logo.className ? ' ' + logo.className : ''}`} key={`${logo.src}-${i}`}>
                <img
                  src={logo.src}
                  alt={logo.alt}
                  loading={i < 12 ? 'eager' : 'lazy'}
                  onError={(e) => handleLogoImgError(e, logo.name)}
                />
              </div>
            ))}
          </div>
          <div className="load-more-wrap">
            <button className="btn-ghost" onClick={handleLoadMoreLogos}>
              {logosExpanded ? 'Show Less' : 'Load More'}
            </button>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           MERGED CTA
      -------------------------------------- */}
      <section className="merged-cta">
        <div className="merged-cta-inner">
          <div className="mcta-col reveal-left">
            <h3>The Work That <em>Speaks</em> For Itself</h3>
            <p>Explore detailed case studies showing the real impact we've created for our clients across industries.</p>
            <div className="mcta-btns">
              {MCTA_BUTTONS.map((btn, i) =>
                btn.href.startsWith('/') ? (
                  <Link to={btn.href} className={btn.className} key={i}>
                    {btn.label} <i className={btn.icon}></i>
                  </Link>
                ) : (
                  <a href={btn.href} className={btn.className} key={i}>
                    {btn.label} <i className={btn.icon}></i>
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
