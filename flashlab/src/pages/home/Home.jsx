import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

/* ============================================================
   STATIC DATA
   ============================================================ */

const HERO_SLIDES = [
  {
    bg: 'images/HerDel.jpeg',
    bgPosMobile: 'left center',
    heading: (
      <>GOA'S MOST <span className="accent-word">TRUSTED</span><br />CREATIVE AGENCY</>
    ),
    small: (
      <b>With over a decade of experience in Goa, we have established benchmarks for
        excellence across hospitality, real estate, lifestyle, and modern brands.</b>
    ),
  },
  {
    bg: 'images/Website-Home Page (Fc Goa).png',
    heading: (
      <><span className="accent-word">SPORTS</span><br />MARKETING</>
    ),
    small: (
      <b>Building powerful sports brands through strategic marketing, creative storytelling, and campaigns that connect with fans and drive engagement.</b>
    ),
  },
  {
    bg: 'images/Website-Home Page.jpg.jpeg',
    textDark: true,
    heading: (
      <b>F &amp; <span className="accent-word">B</span><br />MARKETING</b>
    ),
    small: (
      <b>Blending creative storytelling and strategic marketing to build memorable F&amp;B brands that inspire cravings, engagement, and loyalty.</b>
    ),
  },
  {
    bg: 'images/slide4.jpeg',
    bgPos: 'center 10%',
    heading: (
      <>BUILDING <span className="accent-word">BRANDS</span><br />THAT INSPIRE</>
    ),
    small: (
      <b>Data driven marketing across Meta, Google and other various digital platforms.
        Focused on visibility, engagement and measurable growth.</b>
    ),
  },
];

const HERO_STATS = [
  { value: '10+', label: 'YEARS IN THE GAME' },
  { value: '500+', label: 'IDEAS BROUGHT TO LIFE' },
  { value: '350+', label: 'BRANDS & COUNTING' },
  { value: '25+', label: 'CREATIVE MINDS' },
];

const MARQUEE_ITEMS = [
  'GRAPHIC DESIGN', 'BRANDING', 'WEB DEVELOPMENT', 'SOCIAL MEDIA', 'SEO & GROWTH',
  'PHOTOGRAPHY', 'ANIMATION', 'VIDEO PRODUCTION', 'DIGITAL ADVERTISING',
  'EVENT MANAGEMENT', 'OUTDOOR & PRINT ADS', 'PERFORMANCE MARKETING', 'PRINT MEDIA',
  'LINE PRODUCTION', 'DRONE SERVICES', 'CAMERA RENTALS & GROWTH', 'DOP',
  'CREATIVE DIRECTION', 'AD FILMS',
];

const SERVICES = [
  {
    href: 'html/services/product-design-strategies.html',
    bg: "images/coffe brand.jpg",
    tag: 'Design it',
    titleLine1: 'Product Design',
    titleLine2: '& Strategies',
    desc: 'User-centric product design backed by strategic roadmaps that drive growth and differentiation.',
  },
  {
    href: '/services/web-app-development',
    bg: 'images/feature1.jpeg',
    tag: 'Build it',
    titleLine1: 'Web & App',
    titleLine2: 'Development',
    desc: 'Modern, fast, and conversion focused websites and applications custom built for your business.',
  },
  {
    href: 'html/services/ecommerce.html',
    bg: './images/Website-Susegad.jpeg',
    tag: 'Scale it',
    titleLine1: 'E-Commerce',
    titleLine2: 'Solutions',
    desc: 'End to end online stores built to sell beautiful storefronts, seamless checkout, and growth-focused features.',
  },
];

const ABOUT_POINTS = [
  'Strategy built for growth',
  'Creative that gets remembered',
  'Results that can be measured',
];

const STATS = [
  { target: 25, suffix: 'M+', icon: 'images/stat-icon-audience-reached.png', label: 'People Reached' },
  { target: 5, suffix: 'M+', icon: 'images/stat-icon-meaningful-engagements.png', label: 'Engagements Generated' },
  { target: 10, suffix: 'K+', icon: 'images/stat-icon-creative-assets-produced.png', label: 'Creatives Produced' },
  { target: 500, suffix: '+', icon: 'images/stat-icon-campaigns-executed.png', label: 'Campaigns Delivered' },
];

const FOUNDERS = [
  {
    name: 'Ankith Kedar',
    photo: 'images/ankith-team-portrait-1.jpg',
    role: 'Founder & Creative Director',
    bio: '15+ years in Media, Web, Graphic & UI/UX Design, Data Analytics, and Passionate DJ & Producer. The creative backbone of Flashlab Creative',
    socials: [
      { icon: 'ri-mail-fill', label: 'Email', href: 'mailto:ankith@flashlabcreative.com' },
      { icon: 'ri-whatsapp-fill', label: 'WhatsApp', href: 'https://wa.me/919923580023', external: true },
      { icon: 'ri-linkedin-fill', label: 'LinkedIn', href: 'https://www.linkedin.com/in/ankithkedar?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', external: true },
      { icon: 'ri-instagram-fill', label: 'Instagram', href: 'https://www.instagram.com/ankith.kedar?igsh=MW8zdXMxdGg2bTN5aw==', external: true },
      { icon: 'ri-facebook-fill', label: 'Facebook', href: 'https://www.facebook.com/ankith.kedar', external: true },
      { icon: 'ri-behance-fill', label: 'Behance', href: 'https://www.behance.net/ankithkedar', external: true },
      { icon: 'ri-snapchat-fill', label: 'Snapchat', href: 'https://www.snapchat.com/add/ankithkedar', external: true },
      { icon: 'ri-global-line', label: 'Website', href: '#', external: true },
    ],
  },
  {
    name: 'Anuraj Kedar',
    photo: 'images/anuraj-team-portrait.jpg',
    role: 'Co-Founder & Strategy Lead',
    bio: 'The strategic force at Flashlab Creative. Expert in brand positioning, client relations, and scaling businesses through creative digital strategies.',
    socials: [
      { icon: 'ri-mail-fill', label: 'Email', href: 'mailto:anuraj@flashlabcreative.com' },
      { icon: 'ri-whatsapp-fill', label: 'WhatsApp', href: 'https://wa.me/91ANURAJ_NUMBER_HERE', external: true },
      { icon: 'ri-linkedin-fill', label: 'LinkedIn', href: 'https://www.linkedin.com/in/anurajkedar?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', external: true },
      { icon: 'ri-instagram-fill', label: 'Instagram', href: 'https://www.instagram.com/anurajkedar?igsh=MXB5bTB3dzY0YmdubA==', external: true },
      { icon: 'ri-facebook-fill', label: 'Facebook', href: 'https://www.facebook.com/anurajkedar', external: true },
      { icon: 'ri-behance-fill', label: 'Behance', href: 'https://www.behance.net/anurajkedar', external: true },
      { icon: 'ri-twitter-x-fill', label: 'Twitter', href: 'https://x.com/AnurajKedar', external: true },
      { icon: 'ri-youtube-fill', label: 'YouTube', href: 'https://www.youtube.com/@anurajkedar', external: true },
    ],
  },
];

const CLIENTS_ROW1 = [
  { src: 'images/logos/tikibab-final.png', alt: 'Tikibab' },
  { src: 'images/logos/susegad.png', alt: 'Susegad' },
  { src: 'images/logos/backyard.png', alt: 'Backyard' },
  { src: 'images/logos/mikes place white.png', alt: "Mike's Place" },
  { src: 'images/logos/gen.png', alt: 'Gen' },
  { src: 'images/logos/noorbridals.png', alt: 'Noor Bridals' },
  { src: 'images/logos/brane.png', alt: 'Brane' },
  { src: 'images/logos/theorigin.png', alt: 'Origin' },
  { src: 'images/logos/pedros.png', alt: "Pedro's" },
  { src: 'images/logos/magzika.png', alt: 'Magzika' },
  { src: 'images/logos/ewater.png', alt: 'eWater' },
  { src: 'images/logos/colvaplaza.png', alt: 'Colva Plaza' },
  { src: 'images/logos/caliber2.png', alt: 'Caliber' },
  { src: 'images/logos/babshideout.png', alt: "Bab's Hideout" },
  { src: 'images/logos/akshay.png', alt: 'Akshay' },
  { src: 'images/logos/bakeshop.png', alt: 'Bakeshop' },
  { src: 'images/logos/caeiro.png', alt: 'Caeiro' },
  { src: 'images/logos/cali-logo.png', alt: 'Cali' },
  { src: 'images/logos/Car-Glaze-black-bg.png', alt: 'Car Glaze' },
  { src: 'images/logos/Caravel-Logo.png', alt: 'Caravel' },
  { src: 'images/logos/EdgeWater.png', alt: 'Edge Water' },
  { src: 'images/logos/ghaas phoos.png', alt: 'Ghaas Phoos' },
  { src: 'images/logos/marriots.jpeg', alt: 'marriot' },
  { src: 'images/logos/bullfrog.jpeg', alt: 'bullfrog' },
  { src: 'images/logos/inspired salon.jpeg', alt: 'inspired salon' },
  { src: 'images/logos/NOAA Logo.png', alt: 'NOAA Logo' },
  { src: 'images/logos/Feli-Logo-Black.png', alt: 'Feli-Logo-Black' },
  { src: 'images/logos/Next Level Gym - Logo (1).png', alt: 'Next Level Gym - Logo (1)' },
  { src: 'images/logos/Backstage-Xchange-Logo.png', alt: 'Backstage-Xchange-Logo' },
  { src: 'images/logos/Anoshka - Logo .png', alt: 'Anoshka - Logo ' },
  { src: 'images/logos/jamming goat.jpeg', alt: 'Jamming goat (1)' },
  { src: 'images/logos/borecha.png', alt: 'borecha' },
  { src: 'images/logos/Soul Souffle.png', alt: 'Soul Souffle' },
  { src: 'images/logos/QuickSandEvents.png', alt: 'Quicksand events' },
  { src: 'images/logos/Thalassa.webp', alt: 'Thalassa' },
  { src: 'images/logos/The house of Hyderabad biryani.png', alt: 'The house of Hyderabad biryani' },
  { src: 'images/logos/tinera stays.png', alt: 'tinera stays' },
  { src: 'images/logos/world of wine.png', alt: 'world of wine' },
];

const CLIENTS_ROW2 = [
  { src: 'images/logos/Club-Rickys-Logo.png', alt: "Ricky's" },
  { src: 'images/logos/reginaldo(whitte).png', alt: 'Reginaldo Connect' },
  { src: 'images/logos/regtrust.png', alt: 'Trust' },
  { src: 'images/logos/Dwarka.png', alt: 'Dwarka' },
  { src: 'images/logos/Crafted-Couches.png', alt: 'Crafted Couches' },
  { src: 'images/logos/heineken.png', alt: 'Krank' },
  { src: 'images/logos/Fomento-Reality.png', alt: 'Fomento Reality' },
  { src: 'images/logos/Papiillon-Logo.png', alt: 'Papillon' },
  { src: 'images/logos/the red ginger.png', alt: 'Red Ginger' },
  { src: 'images/logos/severos.png', alt: 'Severos' },
  { src: 'images/logos/Latin-Quarter-Blue.png', alt: 'Latin Quarter' },
  { src: 'images/logos/labarca.png', alt: 'La Barraca' },
  { src: 'images/logos/patisserie.png', alt: 'Patisserie' },
  { src: 'images/logos/Southern-cost.png', alt: 'Southern Coast' },
  { src: 'images/logos/Surf-house-logo.png', alt: 'Surf House' },
  { src: 'images/logos/avtar-kitchen.png', alt: 'Avtar Kitchen' },
  { src: 'images/logos/Pipa-Bela.png', alt: 'Pipa Bela' },
  { src: 'images/logos/fc-goa.png', alt: 'FC Goa' },
  { src: 'images/logos/Robins-Ark(logo).png', alt: "Robin's Ark" },
  { src: 'images/logos/Hide-Expo.png', alt: 'Hide Expo' },
  { src: 'images/logos/holi.png', alt: 'Holi Dhun' },
  { src: 'images/logos/KAP.png', alt: 'KAP Panandiker' },
  { src: 'images/logos/Permaguard-final - Edited.png', alt: 'Permaguard' },
  { src: 'images/logos/tataki.png', alt: 'Tataki' },
  { src: 'images/logos/tulum.png', alt: 'Tulum' },
  { src: 'images/logos/YU hotel.png', alt: 'YU Hotel' },
  { src: 'images/logos/Yacht  club goa.png', alt: 'Yacht club goa' },
  { src: 'images/logos/hive.jpeg', alt: 'hive' },
  { src: 'images/logos/Krank.png', alt: 'Krank' },
  { src: 'images/logos/myra.jpeg', alt: 'myra' },
  { src: 'images/logos/purple mint.jpeg', alt: 'Purple Mint kitchen & Bar' },
  { src: 'images/logos/MILLIONHAIR.jpg', alt: 'MILLIONHAIR' },
  { src: 'images/logos/white.png', alt: 'white' },
  { src: 'images/logos/sunschool.png', alt: 'sunschool' },
  { src: 'images/logos/parashoot.png', alt: 'parashoot' },
  { src: 'images/logos/RADISSON.jpg', alt: 'RADISSON' },
  { src: 'images/logos/SOCHI.jpg', alt: 'SOCHI' },
  { src: 'images/logos/MAYFAIR.jpg', alt: 'MAYFAIR' },
  { src: 'images/logos/MIDDLE.jpg', alt: 'MIDDLE' },
  { src: 'images/logos/KAMAT.jpg', alt: 'KAMAT' },
  { src: 'images/logos/BAY.jpg', alt: 'BAY' },
  { src: 'images/logos/HOMEFIRST.png', alt: 'HOMEFIRST' },
  { src: 'images/logos/FlyingFriday.png', alt: 'FLYING' },
  { src: 'images/logos/Fred Dsouza.png', alt: 'FRED' },
  { src: 'images/logos/CLOVER.png', alt: 'CLOVER' },
  { src: 'images/logos/theme props.jpg', alt: 'theme props' },
  { src: 'images/logos/mambo.jpg', alt: 'mambo' },
  { src: 'images/logos/CapeTownCafe.png', alt: 'CapeTownCafe' },
  { src: 'images/logos/Mickeys.png', alt: 'Mickeys' },
  { src: 'images/logos/Double Hangover Easter Bash - Logo.png', alt: 'Double Hangover Easter Bash - Logo' },
  { src: 'images/logos/Ziki Logo (Black).png', alt: 'Ziki Logo (Black)' },
  { src: 'images/logos/bash bishtro.jpeg', alt: 'bash bishtro' },
];

const TESTIMONIALS = [
  { stars: 5, text: "Finally a team that genuinely knows their stuff! They seamlessly blend creativity with strategy, providing services in digital marketing, websites, reputation management, photography and videography. Love their energy, attention to detail, and the insights they bring to every project. Definitely my go-to team for any business looking to grow its online presence.", name: "Ervin Sequeira", role: "Google Review", initial: "E", color: "#a8e832", link: "https://share.google/WvRLau5CdmCwfIjYH" },
  { stars: 5, text: "We've had a fantastic experience with Flashlab Creative. Their social media strategies are creative and impactful. Our engagement and reach have grown steadily since we started working with them. Anura and his team are professional, easy to communicate with, and always on top of trends. Highly recommended!", name: "Kelton D'mello", role: "Google Review", initial: "K", color: "#7c3aed", link: "https://share.google/XAdubvNbttGH4bZMF" },
  { stars: 5, text: "Thoroughly impressed with Flashlab Creative's work on Bab's Hideout's social media! Their content is engaging, and they post regularly, keeping our audience entertained and informed. Their promptness and fast response times are top-notch. Highly recommend Flashlab Creative for all your social media needs!", name: "Bab's Hideout", role: "Google Review", initial: "B", color: "#0891b2", link: "https://share.google/V5yeDY0rmCyif1FbT" },
  { stars: 5, text: "They followed the brief to the T and the outcome was amazing. Super happy with the professionalism and the creativity involved. They are not your standard studio — they think out of the box and deliver perfection. Thanks guys for capturing all the amazing moments. You've given us a perfect box of memories!", name: "Giselle Marie", role: "Google Review", initial: "G", color: "#15803d", link: "https://share.google/a8asQUj0AykU7TZFA" },
  { stars: 5, text: "Had an incredible experience, the environment was always professional. A big shoutout to Anuraj for being the most down-to-earth person I've worked with.", name: "Meliston Pinto", role: "Google Review", initial: "M", color: "#b45309", link: "https://share.google/Tz02QKfK0rHk1CsVa" },
  { stars: 5, text: "Flashlab Creative is the premium sector of all things creative. Had appointed them for graphic designing work and they delivered with exceeding expectations. They made whatever changes I wanted till I was satisfied with the outcome. I would recommend for all their services!", name: "Anushka Rodrigues", role: "Google Review", initial: "A", color: "#be185d", link: "https://share.google/L1DO36QQrqbjRB8UO" },
  { stars: 5, text: "I chose Oliver and team to help me with our wedding. It was beautifully captured, the team was really accommodating, and helpful. I couldn't have asked for more. Thank you for helping me create beautiful memories.", name: "Karen Callaghan", role: "Google Review", initial: "K", color: "#6d28d9", link: "https://share.google/Qdw9Tc0Zw5Cun4SpO" },
  { stars: 5, text: "Excellent marketing agency, very professional and great delivery.", name: "Clevio Pinto", role: "Google Review", initial: "C", color: "#0f766e", link: "https://share.google/TBYUkAMnAPzhcJgMe" },
  { stars: 5, text: "Really well executed Promoshoot for our Showroom. Well planned and delivery of final output was really beautiful. Thanks guys!", name: "Saish Borkar", role: "Google Review", initial: "S", color: "#a8e832", link: "https://share.google/1NUlHtBbrFnGKiEYw" },
  { stars: 5, text: "Amazing group of minds at Flashlab Creative. Got my website done here — couldn't be happier.", name: "Elsa Lumia", role: "Google Review", initial: "E", color: "#f97316", link: "https://share.google/O5dzxfHCk5Z6s1TlV" },
  { stars: 5, text: "Always great to see these guys do great video & editing work. These people are the best ones in Goa.", name: "Mayuresh Naik", role: "Google Review", initial: "P", color: "#dc2626", link: "https://share.google/PMMh4Tba7yjtRyKcY" },
];

const FOUNDER_QUOTES = [
  {
    quote: "At Flashlab Creative, we believe in creativity, collaboration, and consistency. We are a team of artists, strategists, and creators with one shared objective: to work together and deliver quality work to our clients.",
    name: 'Ankith Kedar',
    role: 'Founder, Flashlab Creative',
    avatar: 'images/ankith-team-portrait-1.jpg',
  },
  {
    quote: "Every brand has a story worth telling. At Flashlab Creative, we make sure that story is heard with clarity, passion, and a strategy that turns vision into lasting impact.",
    name: 'Anuraj Kedar',
    role: 'Co-Founder, Flashlab Creative',
    avatar: 'images/anuraj-team-portrait.jpg',
  },
];

const HERO_DURATION = 5000;
const TESTI_CLONE_COUNT = 4;
const TESTI_GAP = 20;
const TESTI_N = TESTIMONIALS.length;
const VIDEO_ID = 'H2MknxI6G2E';
const VIDEO_LOCAL_SRC = 'videos/our-story.mp4';
const VIDEO_YT_WATCH_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}`;
const VIDEO_YT_EMBED_URL = `https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`;

const LOOPED_TESTIMONIALS = [
  ...TESTIMONIALS.slice(TESTI_N - TESTI_CLONE_COUNT).map((t, i) => ({ ...t, realIndex: TESTI_N - TESTI_CLONE_COUNT + i, loopKey: `pre-${i}` })),
  ...TESTIMONIALS.map((t, i) => ({ ...t, realIndex: i, loopKey: `real-${i}` })),
  ...TESTIMONIALS.slice(0, TESTI_CLONE_COUNT).map((t, i) => ({ ...t, realIndex: i, loopKey: `post-${i}` })),
];

/* ============================================================
   COMPONENT
   ============================================================ */

export default function Home() {
  /* ---------- HERO SLIDER ---------- */
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroExiting, setHeroExiting] = useState(false);
  const [heroBg, setHeroBg] = useState({
    url: HERO_SLIDES[0].bg,
    pos: HERO_SLIDES[0].bgPos || 'center',
    opacity: 1,
  });
  const heroIndexRef = useRef(0);
  const heroAnimatingRef = useRef(false);
  const heroTimerRef = useRef(null);

  const setHeroBackground = useCallback((index) => {
    const slide = HERO_SLIDES[index];
    const isMobile = window.innerWidth <= 640;
    const pos = (isMobile && slide.bgPosMobile) || slide.bgPos || 'center';
    const img = new Image();
    const applyFade = () => {
      setHeroBg((prev) => ({ ...prev, opacity: 0 }));
      setTimeout(() => setHeroBg({ url: slide.bg, pos, opacity: 1 }), 200);
    };
    img.onload = applyFade;
    img.src = slide.bg;
    if (img.complete) applyFade();
  }, []);

  const resetHeroTimer = useCallback(() => {
    clearInterval(heroTimerRef.current);
    heroTimerRef.current = setInterval(() => {
      goToHeroSlide((heroIndexRef.current + 1) % HERO_SLIDES.length);
    }, HERO_DURATION);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goToHeroSlide = useCallback((index) => {
    if (index === heroIndexRef.current || heroAnimatingRef.current) return;
    heroAnimatingRef.current = true;
    setHeroExiting(true);
    setTimeout(() => {
      heroIndexRef.current = index;
      setHeroIndex(index);
      setHeroExiting(false);
      setHeroBackground(index);
      heroAnimatingRef.current = false;
      resetHeroTimer();
    }, 500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setHeroBackground]);

  useEffect(() => {
    setHeroBackground(0);
    resetHeroTimer();
    function onKey(e) {
      if (e.key === 'ArrowLeft') goToHeroSlide((heroIndexRef.current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
      if (e.key === 'ArrowRight') goToHeroSlide((heroIndexRef.current + 1) % HERO_SLIDES.length);
    }
    document.addEventListener('keydown', onKey);
    return () => {
      clearInterval(heroTimerRef.current);
      document.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- PARALLAX BLOBS ---------- */
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const blob3Ref = useRef(null);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      if (blob1Ref.current) blob1Ref.current.style.transform = `translateY(${y * 0.08}px)`;
      if (blob2Ref.current) blob2Ref.current.style.transform = `translateY(${y * 0.05}px)`;
      if (blob3Ref.current) blob3Ref.current.style.transform = `translateY(${y * 0.08}px)`;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ---------- MARQUEE ---------- */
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

  /* ---------- SCROLL REVEAL (.reveal / .reveal-left / .reveal-right) ---------- */
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('active');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '200px 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* ---------- AURORA / DUST CANVAS ("Our Work" band) ---------- */
  const auroraRef = useRef(null);
  const dustRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ac = auroraRef.current;
    const dc = dustRef.current;
    if (!ac || !dc) return;
    const a = ac.getContext('2d');
    const d = dc.getContext('2d');
    let AW, AH, adpr, DW, DH, ddpr, motes = [];
    let stopped = false;
    let rafId = null;
    let resizeTimer = null;

    const orbs = [
      { c: '241,90,53', r: 0.55, x: 0.70, y: 0.42, ax: 0.14, ay: 0.10, sx: 0.00021, sy: 0.00027, px: 0, py: 1.4 },
      { c: '164,232,60', r: 0.46, x: 0.78, y: 0.62, ax: 0.16, ay: 0.12, sx: 0.00026, sy: 0.00019, px: 2.1, py: 0.4 },
      { c: '126,92,255', r: 0.60, x: 0.55, y: 0.50, ax: 0.18, ay: 0.14, sx: 0.00017, sy: 0.00023, px: 3.7, py: 2.6 },
      { c: '255,86,170', r: 0.40, x: 0.86, y: 0.35, ax: 0.10, ay: 0.12, sx: 0.00031, sy: 0.00029, px: 1.2, py: 3.1 },
      { c: '43,217,196', r: 0.38, x: 0.62, y: 0.70, ax: 0.13, ay: 0.09, sx: 0.00023, sy: 0.00033, px: 4.4, py: 0.9 },
    ];

    function sizeAurora() {
      adpr = Math.min(window.devicePixelRatio || 1, 1.5);
      AW = ac.clientWidth; AH = ac.clientHeight;
      ac.width = AW * adpr; ac.height = AH * adpr;
      a.setTransform(adpr, 0, 0, adpr, 0, 0);
    }
    function drawAurora(t) {
      if (!AW || !AH) return;
      a.clearRect(0, 0, AW, AH);
      a.globalCompositeOperation = 'lighter';
      const base = Math.max(AW, AH);
      for (const o of orbs) {
        const x = (o.x + Math.sin(t * o.sx + o.px) * o.ax) * AW;
        const y = (o.y + Math.cos(t * o.sy + o.py) * o.ay) * AH;
        const R = o.r * base;
        const g = a.createRadialGradient(x, y, 0, x, y, R);
        g.addColorStop(0, 'rgba(' + o.c + ',0.55)');
        g.addColorStop(0.4, 'rgba(' + o.c + ',0.22)');
        g.addColorStop(1, 'rgba(' + o.c + ',0)');
        a.fillStyle = g;
        a.beginPath(); a.arc(x, y, R, 0, Math.PI * 2); a.fill();
      }
      a.globalCompositeOperation = 'source-over';
    }
    function sizeDust() {
      ddpr = Math.min(window.devicePixelRatio || 1, 2);
      DW = dc.clientWidth; DH = dc.clientHeight;
      dc.width = DW * ddpr; dc.height = DH * ddpr;
      d.setTransform(ddpr, 0, 0, ddpr, 0, 0);
      motes = [];
      const n = Math.round(DW * DH / 9000);
      for (let i = 0; i < n; i++) {
        motes.push({
          x: Math.random() * DW, y: Math.random() * DH,
          r: Math.random() * 1.4 + 0.3,
          vy: -(Math.random() * 0.18 + 0.04),
          vx: (Math.random() - 0.5) * 0.06,
          tw: Math.random() * Math.PI * 2, sp: Math.random() * 0.03 + 0.008,
          base: Math.random() * 0.4 + 0.2,
        });
      }
    }
    function drawDust() {
      if (!DW || !DH) return;
      d.clearRect(0, 0, DW, DH);
      for (const m of motes) {
        if (!reduce) { m.x += m.vx; m.y += m.vy; m.tw += m.sp; }
        if (m.y < -4) { m.y = DH + 4; m.x = Math.random() * DW; }
        if (m.x < -4) m.x = DW + 4; else if (m.x > DW + 4) m.x = -4;
        const al = m.base + Math.sin(m.tw) * 0.22;
        d.globalAlpha = Math.max(0, al);
        d.fillStyle = '#ffffff';
        d.beginPath(); d.arc(m.x, m.y, m.r, 0, Math.PI * 2); d.fill();
      }
      d.globalAlpha = 1;
    }
    function loop(t) {
      if (stopped) return;
      drawAurora(t);
      drawDust();
      if (!reduce) rafId = requestAnimationFrame(loop);
    }
    function start() {
      sizeAurora();
      sizeDust();
      if (reduce) { drawAurora(8000); drawDust(); }
      else rafId = requestAnimationFrame(loop);
    }
    function handleResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(start, 150);
    }

    window.addEventListener('resize', handleResize);
    start();

    return () => {
      stopped = true;
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  /* ---------- STATS COUNTER ---------- */
  const statsGridRef = useRef(null);
  const statRefs = useRef([]);

  useEffect(() => {
    const grid = statsGridRef.current;
    if (!grid) return;
    function animate(el, target) {
      if (!el) return;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / 1800, 1);
        el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target);
        if (p < 1) requestAnimationFrame(tick); else el.textContent = target;
      }
      requestAnimationFrame(tick);
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          STATS.forEach((s, i) => animate(statRefs.current[i], s.target));
          io.disconnect();
        }
      });
    }, { threshold: 0.3 });
    io.observe(grid);
    return () => io.disconnect();
  }, []);

  /* ---------- VIDEO MODAL ---------- */
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activePlayer, setActivePlayer] = useState('file');
  const [videoSrc, setVideoSrc] = useState('');
  const [iframeSrc, setIframeSrc] = useState('');
  const videoRef = useRef(null);

  const openVideoModal = useCallback(() => {
    setVideoModalOpen(true);
    document.body.style.overflow = 'hidden';
    setActivePlayer('file');
    setIframeSrc('');
    setVideoSrc(VIDEO_LOCAL_SRC);
  }, []);

  const closeVideoModal = useCallback(() => {
    setVideoModalOpen(false);
    document.body.style.overflow = '';
    setTimeout(() => {
      setIframeSrc('');
      setVideoSrc('');
      if (videoRef.current) {
        try {
          videoRef.current.pause();
          videoRef.current.removeAttribute('src');
          videoRef.current.load();
        } catch (e) { /* noop */ }
      }
    }, 380);
  }, []);

  const handleVideoError = useCallback(() => {
    setActivePlayer('youtube');
    setVideoSrc('');
    setIframeSrc(VIDEO_YT_EMBED_URL);
  }, []);

  const handleVideoCanPlay = useCallback(() => {
    setActivePlayer('file');
    setIframeSrc('');
  }, []);

  useEffect(() => {
    if (videoModalOpen && videoSrc && videoRef.current) {
      const p = videoRef.current.play();
      if (p && p.catch) p.catch(() => {});
    }
  }, [videoModalOpen, videoSrc]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape' && videoModalOpen) closeVideoModal();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [videoModalOpen, closeVideoModal]);

  /* ---------- TESTIMONIALS CAROUSEL ---------- */
  const [testiCurrent, setTestiCurrent] = useState(TESTI_CLONE_COUNT);
  const [testiJump, setTestiJump] = useState(false);
  const [expandedCards, setExpandedCards] = useState({});
  const [seeMoreNeeded, setSeeMoreNeeded] = useState({});
  const testiTrackRef = useRef(null);
  const testiCurrentRef = useRef(TESTI_CLONE_COUNT);
  const testiBusyRef = useRef(false);
  const testiAutoTimerRef = useRef(null);
  const testiTouchStartRef = useRef(0);
  const testiPRefs = useRef({});

  useEffect(() => {
    testiCurrentRef.current = testiCurrent;
  }, [testiCurrent]);

  const getTestiStep = useCallback(() => {
    const track = testiTrackRef.current;
    const first = track && track.firstElementChild;
    return first ? first.offsetWidth + TESTI_GAP : 300;
  }, []);

  const jumpTestiTo = useCallback((idx) => {
    testiCurrentRef.current = idx;
    setTestiJump(true);
    setTestiCurrent(idx);
  }, []);

  const goTestiTo = useCallback((idx) => {
    if (testiBusyRef.current) return;
    testiBusyRef.current = true;
    testiCurrentRef.current = idx;
    setTestiCurrent(idx);
  }, []);

  const stopTestiAuto = useCallback(() => {
    clearInterval(testiAutoTimerRef.current);
    testiAutoTimerRef.current = null;
  }, []);

  const startTestiAuto = useCallback(() => {
    stopTestiAuto();
    testiAutoTimerRef.current = setInterval(() => {
      goTestiTo(testiCurrentRef.current + 1);
    }, 3500);
  }, [stopTestiAuto, goTestiTo]);

  const handleTestiTransitionEnd = useCallback(() => {
    const idx = testiCurrentRef.current;
    if (idx >= TESTI_N + TESTI_CLONE_COUNT) jumpTestiTo(idx - TESTI_N);
    else if (idx < TESTI_CLONE_COUNT) jumpTestiTo(idx + TESTI_N);
    testiBusyRef.current = false;
  }, [jumpTestiTo]);

  useLayoutEffect(() => {
    if (testiJump && testiTrackRef.current) {
      void testiTrackRef.current.offsetHeight;
      setTestiJump(false);
    }
  }, [testiJump, testiCurrent]);

  useLayoutEffect(() => {
    const result = {};
    Object.entries(testiPRefs.current).forEach(([idx, el]) => {
      if (el) result[idx] = el.scrollHeight > el.clientHeight + 2;
    });
    setSeeMoreNeeded(result);
  }, []);

  useEffect(() => {
    jumpTestiTo(TESTI_CLONE_COUNT);
    startTestiAuto();
    return () => stopTestiAuto();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTestiPrev = () => { stopTestiAuto(); goTestiTo(testiCurrentRef.current - 1); startTestiAuto(); };
  const handleTestiNext = () => { stopTestiAuto(); goTestiTo(testiCurrentRef.current + 1); startTestiAuto(); };
  const handleTestiDot = (i) => { stopTestiAuto(); goTestiTo(TESTI_CLONE_COUNT + i); startTestiAuto(); };
  const handleTestiTouchStart = (e) => { testiTouchStartRef.current = e.touches[0].clientX; stopTestiAuto(); };
  const handleTestiTouchEnd = (e) => {
    const dx = testiTouchStartRef.current - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 40) dx > 0 ? goTestiTo(testiCurrentRef.current + 1) : goTestiTo(testiCurrentRef.current - 1);
    startTestiAuto();
  };
  const handleSeeMoreClick = (loopIndex) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    setExpandedCards((prev) => ({ ...prev, [loopIndex]: !prev[loopIndex] }));
  };

  const testiRealActive = ((testiCurrent - TESTI_CLONE_COUNT) % TESTI_N + TESTI_N) % TESTI_N;

  /* ---------- FOUNDER QUOTES REVEAL ---------- */
  const [fqVisible, setFqVisible] = useState([]);
  const fqRefs = useRef([]);

  useEffect(() => {
    const els = fqRefs.current.filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = fqRefs.current.indexOf(entry.target);
          setFqVisible((prev) => {
            const next = [...prev];
            next[idx] = true;
            return next;
          });
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '200px 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* ============================================================
     RENDER
     ============================================================ */
  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero" id="home">
        <div
          className="hero-bg-img"
          id="heroBgImg"
          style={{
            backgroundImage: `url('${heroBg.url}')`,
            backgroundPosition: heroBg.pos,
            opacity: heroBg.opacity,
            transition: 'opacity 0.85s cubic-bezier(0.4,0,0.2,1)',
          }}
        />
        <div className="hero-noise" />
        <div className="blob blob-1" ref={blob1Ref} />
        <div className="blob blob-2" ref={blob2Ref} />
        <div className="blob blob-3" ref={blob3Ref} />

        <button
          className="hero-arrow hero-arrow-prev"
          id="heroArrowPrev"
          aria-label="Previous slide"
          onClick={() => goToHeroSlide((heroIndexRef.current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
        >
          &#8592;
        </button>
        <button
          className="hero-arrow hero-arrow-next"
          id="heroArrowNext"
          aria-label="Next slide"
          onClick={() => goToHeroSlide((heroIndexRef.current + 1) % HERO_SLIDES.length)}
        >
          &#8594;
        </button>

        <div className="hero-wrap">
          <div className="dots" id="heroDots">
            {HERO_SLIDES.map((_, i) => (
              <span
                key={i}
                className={`${i === heroIndex ? 'active' : ''} ${i < heroIndex ? 'done' : ''}`.trim()}
                onClick={() => goToHeroSlide(i)}
              />
            ))}
          </div>

          <div className="hero-slider">
            {HERO_SLIDES.map((slide, i) => (
              <div
                key={i}
                className={`slide ${i === heroIndex ? 'active' : ''} ${heroExiting && i === heroIndex ? 'exiting' : ''}`.trim()}
                data-bg={slide.bg}
                data-bg-pos-mobile={slide.bgPosMobile}
                data-bg-pos={slide.bgPos}
                data-text={slide.textDark ? 'dark' : undefined}
              >
                <h1 className="hero-heading">{slide.heading}</h1>
                <p className="hero-slide-small">{slide.small}</p>
              </div>
            ))}
          </div>

          <div className="hero-btns reveal">
            <a href="portfolio.html" className="btn-red">See Our Work <i className="ri-arrow-right-line" /></a>
            <a href="story.html" className="btn-ghost" style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.7)' }}>Our Story</a>
          </div>

          <div className="hero-stats reveal">
            {HERO_STATS.map((s, i) => (
              <React.Fragment key={s.label}>
                <div className="hstat"><strong>{s.value}</strong><span>{s.label}</span></div>
                {i < HERO_STATS.length - 1 && <div className="hstat-divider" />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="marquee-strip">
        <div className="marquee-track" ref={marqueeTrackRef}>
          {MARQUEE_ITEMS.map((item) => (
            <span key={`m1-${item}`}>{item}</span>
          ))}
          {MARQUEE_ITEMS.map((item) => (
            <span key={`m2-${item}`} aria-hidden="true">{item}</span>
          ))}
        </div>
      </div>

      {/* FEATURED SERVICES */}
      <section className="services-section">
        <div className="wrap">
          <div className="services-header reveal" style={{ textAlign: 'center', marginBottom: 44 }}>
            <div className="sec-eyebrow"><span /> Featured Offerings</div>
            <h2 className="sec-heading">WE BUILD <em>DIGITAL</em></h2>
          </div>

          <div className="svc-grid-bottom reveal">
            {SERVICES.map((s) => (
              <a className="svc-card" href={s.href} key={s.href}>
                <div className="svc-bg" style={{ backgroundImage: `url('${s.bg}')` }} />
                <div className="svc-gradient" />
                <div className="svc-accent" />
                <div className="svc-content">
                  <span className="svc-tag">{s.tag}</span>
                  <h3 className="svc-title">{s.titleLine1}<br />{s.titleLine2}</h3>
                  <p className="svc-desc">{s.desc}</p>
                  <span className="svc-explore">Explore <i className="ri-arrow-right-line" /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="wrap">
          <div className="about-grid">
            <div className="about-img-col reveal-left">
              <div className="about-img-frame">
                <div className="about-img-ph">
                  <div className="img-overlay-text">Since 2016</div>
                </div>
              </div>
              <div className="about-img-small">
                <div className="about-img-ph2" />
              </div>
            </div>
            <div className="about-text-col reveal-right">
              <p className="sec-eyebrow">&mdash; About Agency</p>
              <h2 className="sec-heading">Your Vision.<br /><em>Our Creation.</em></h2>
              <p className="sec-body">Flashlab Creative is a Goa based creative agency building brands through strategy, design, content and digital marketing. We combine creativity with performance to create work that looks good and delivers results.</p>
              <ul className="about-list">
                {ABOUT_POINTS.map((point) => (
                  <li key={point}><i className="ri-checkbox-circle-fill" /> {point}</li>
                ))}
              </ul>
              <a href="about.html" className="btn-red mt-btn">Know More <i className="ri-arrow-right-line" /></a>
            </div>
          </div>

          {/* Our Work band */}
          <div className="outstanding-section">
            <div className="outstanding-bg">
              <canvas id="flAurora" ref={auroraRef} />
              <canvas id="flDust" ref={dustRef} />
            </div>
            <div className="outstanding-overlay" />
            <div className="outstanding-slant-top" />

            <div className="outstanding-inner">
              <div className="outstanding-text reveal-left">
                <p className="sec-eyebrow" style={{ color: 'rgba(255,255,255,0.6)' }}>&mdash; Our Work</p>
                <h2 className="outstanding-heading">Work That Speaks for <em>Itself</em></h2>
                <p className="outstanding-body">A showcase of ideas brought to life through strategy, creativity, and execution.
                  Every project reflects the passion, detail, and impact behind the brands we build.</p>
              </div>
              <div className="outstanding-video-col reveal-right">
                <button className="video-play-btn" id="videoPlayBtn" aria-label="Play video" onClick={openVideoModal}>
                  <span className="video-play-icon"><i className="ri-play-fill" /></span>
                  <span className="video-play-label">Watch Our Story</span>
                </button>
              </div>
            </div>
          </div>

          {/* VIDEO MODAL */}
          <div className={`video-modal${videoModalOpen ? ' active' : ''}`} id="videoModal">
            <div className="video-modal-backdrop" id="videoModalBackdrop" onClick={closeVideoModal} />
            <div className="video-modal-box">
              <div className="video-modal-header">
                <span className="video-modal-title">Flashlab Creative</span>
                <div className="video-modal-actions">
                  <a href={VIDEO_YT_WATCH_URL} target="_blank" rel="noopener" className="video-yt-link" id="videoYtLink">
                    <i className="ri-youtube-fill" /> Open in YouTube
                  </a>
                  <button className="video-modal-close" id="videoModalClose" aria-label="Close" onClick={closeVideoModal}>
                    <i className="ri-close-line" />
                  </button>
                </div>
              </div>
              <div className="video-embed-wrap">
                <video
                  id="videoFile"
                  ref={videoRef}
                  controls
                  playsInline
                  preload="metadata"
                  src={videoSrc || undefined}
                  onError={handleVideoError}
                  onCanPlay={handleVideoCanPlay}
                  style={{
                    position: 'absolute', inset: 0, width: '100%', height: '100%',
                    background: '#000',
                    display: activePlayer === 'file' && videoSrc ? 'block' : 'none',
                  }}
                />
                <iframe
                  id="videoIframe"
                  src={iframeSrc}
                  title="Flashlab Creative"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  style={{ display: activePlayer === 'youtube' ? '' : 'none' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section" id="stats">
        <div className="stats-noise" />
        <div className="wrap">
          <div className="sec-header centered reveal" style={{ marginBottom: 40 }}>
            <p className="sec-eyebrow">&mdash; Numbers That Speak</p>
            <h2 className="sec-heading"><span className="impact-our">Our</span> <em>IMPACT.</em></h2>
          </div>
          <div className="stats-grid" ref={statsGridRef}>
            {STATS.map((s, i) => (
              <div className="stat-item reveal" style={{ '--delay': `${i * 0.1}s` }} key={s.label}>
                <div className="stat-top">
                  <div className="stat-num-wrap">
                    <span
                      className="stat-num counter"
                      data-target={s.target}
                      ref={(el) => { statRefs.current[i] = el; }}
                    >0</span>
                    <span className="stat-suf">{s.suffix}</span>
                  </div>
                  <img src={s.icon} alt="" className="stat-icon" />
                </div>
                <p>{s.label}</p>
                <div className="stat-bar" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO MADE IT — FOUNDERS */}
      <section className="made-it" id="made">
        <div className="wrap">
          <div className="sec-header centered reveal" style={{ marginBottom: 36 }}>
            <p className="sec-eyebrow">&mdash; Behind FlashLab</p>
            <h2 className="sec-heading" style={{ marginBottom: 14 }}>The Founders</h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.97rem', margin: 0 }}>The people who brought this vision to life.</p>
          </div>
          <div className="made-grid">
            {FOUNDERS.map((f, i) => (
              <div className="founder-card reveal" style={{ '--delay': `${i * 0.12}s` }} key={f.name}>
                <div className="founder-photo"><img src={f.photo} alt={f.name} /></div>
                <div className="founder-info">
                  <h4>{f.name}</h4>
                  <p>{f.role}</p>
                  <p>{f.bio}</p>
                  <div className="founder-socials">
                    {f.socials.map((s) => (
                      <a href={s.href} key={s.label} target={s.external ? '_blank' : undefined} rel={s.external ? 'noopener' : undefined}>
                        <span className="s-icon"><i className={s.icon} /></span>
                        <span className="s-label">{s.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="clients-section">
        <div className="clients-header">
          <span className="clients-main-title">Our Clients</span>
          <p className="clients-sub-title">Across Goa &amp; India</p>
        </div>
        <hr className="clients-header-divider" />
        <div className="clients-belt-wrapper">
          <div className="clients-row clients-row-1">
            <div className="clients-belt-track belt-fwd" id="cl-row1-track">
              {[...CLIENTS_ROW1, ...CLIENTS_ROW1].map((logo, i) => (
                <React.Fragment key={i}>
                  <div className="cl-item"><img src={logo.src} alt={logo.alt} loading="lazy" draggable="false" /></div>
                  <div className="cl-sep" />
                </React.Fragment>
              ))}
            </div>
          </div>
          <div className="clients-row clients-row-2">
            <div className="clients-belt-track belt-rev" id="cl-row2-track">
              {[...CLIENTS_ROW2, ...CLIENTS_ROW2].map((logo, i) => (
                <React.Fragment key={i}>
                  <div className="cl-item"><img src={logo.src} alt={logo.alt} loading="lazy" draggable="false" /></div>
                  <div className="cl-sep" />
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
        <div className="clients-view-all">
          <a href="clients.html#brand-partners">View All Brand Partnerships <i className="ri-arrow-right-up-line" /></a>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-noise" />
        <div className="cta-blob" />
        <div className="wrap cta-inner">
          <div className="reveal">
            <p className="sec-eyebrow" style={{ color: 'var(--text)' }}>&mdash; Got Something In Mind?</p>
            <h2 className="cta-heading">Let's make<br />it<em> Happen.</em></h2>
            <p style={{ color: 'var(--text)', marginTop: 14, fontSize: '0.95rem' }}>From a rough thought to a full fledged brand bring it to us.</p>
          </div>
          <div className="cta-actions reveal">
            <Link to="/connect" className="btn-white">Start a Project <i className="ri-arrow-right-line" /></Link>
            <a href="#work" className="btn-white">See Our Work <i className="ri-arrow-right-line" /></a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testi-section" id="testimonials">
        <div className="testi-bg" />
        <div className="testi-overlay" />
        <div className="wrap">
          <div className="sec-header centered reveal">
            <p className="sec-eyebrow">&mdash; Kind Words</p>
            <h2 className="sec-heading">From our <em>Clients</em></h2>
            <p className="sec-sub">GOOD WORK GETS TALKED ABOUT</p>
            <p>Here's what our clients had to say.</p>
          </div>
        </div>
        <div className="testi-carousel-outer" onMouseEnter={stopTestiAuto} onMouseLeave={startTestiAuto}>
          <div className="testi-carousel-viewport">
            <div
              className="testi-carousel-track"
              id="testiCarouselTrack"
              ref={testiTrackRef}
              onTransitionEnd={handleTestiTransitionEnd}
              onTouchStart={handleTestiTouchStart}
              onTouchEnd={handleTestiTouchEnd}
              style={{
                transform: `translateX(-${testiCurrent * getTestiStep()}px)`,
                transition: testiJump ? 'none' : undefined,
              }}
            >
              {LOOPED_TESTIMONIALS.map((t, loopIndex) => (
                <a
                  key={t.loopKey}
                  className={`testi-card${expandedCards[loopIndex] ? ' expanded' : ''}`}
                  href={t.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="testi-top-row">
                    <div className="testi-avatar" style={{ background: `${t.color}20`, borderColor: `${t.color}60`, color: t.color }}>
                      {t.img ? <img src={t.img} alt={t.name} /> : t.initial}
                    </div>
                    <div className="testi-author-info"><strong>{t.name}</strong><span>{t.role}</span></div>
                    <div className="testi-google-badge" aria-hidden="true">
                      <svg viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" />
                        <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" />
                        <path fill="#FBBC05" d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71s.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.042l3.007-2.332z" />
                        <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.580z" />
                      </svg>
                    </div>
                  </div>
                  <div className="testi-stars">{'★'.repeat(t.stars)}</div>
                  <div className="testi-text-wrap">
                    <p ref={t.loopKey.startsWith('real-') ? (el) => { testiPRefs.current[t.realIndex] = el; } : undefined}>
                      {t.text}
                    </p>
                    <button
                      type="button"
                      className="testi-seemore"
                      onClick={handleSeeMoreClick(loopIndex)}
                      style={{ display: seeMoreNeeded[t.realIndex] === false ? 'none' : undefined }}
                    >
                      {expandedCards[loopIndex] ? 'See less' : 'See more'}
                    </button>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="testi-carousel-nav">
          <button className="testi-nav-btn" id="testiPrev" aria-label="Previous" onClick={handleTestiPrev}>&#8592;</button>
          <div className="testi-nav-dots" id="testiDots">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`testi-nav-dot${i === testiRealActive ? ' active' : ''}`}
                aria-label={`Go to review ${i + 1}`}
                onClick={() => handleTestiDot(i)}
              />
            ))}
          </div>
          <button className="testi-nav-btn" id="testiNext" aria-label="Next" onClick={handleTestiNext}>&#8594;</button>
        </div>
      </section>

      {/* FOUNDER QUOTES */}
      <div className="founder-quote-section" id="founderQuoteSlider">
        {FOUNDER_QUOTES.map((q, i) => (
          <React.Fragment key={q.name}>
            <div
              className={`founder-quote${fqVisible[i] ? ' fq-visible' : ' fq-hidden'}`}
              ref={(el) => { fqRefs.current[i] = el; }}
            >
              <div className="fq-accent-bar" />
              <div className="fq-icon"><i className="ri-double-quotes-l" /></div>
              <blockquote>{q.quote}</blockquote>
              <div className="fq-author">
                <div className="fq-avatar"><img src={q.avatar} alt={q.name} /></div>
                <div>
                  <strong>{q.name}</strong>
                  <span>{q.role}</span>
                </div>
              </div>
            </div>
            {i < FOUNDER_QUOTES.length - 1 && <div className="fq-vdivider" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
