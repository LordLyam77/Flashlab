import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './About.css';

/* ============================================================
   STATIC DATA — transcribed from about.html + js/pages/about.js
   ============================================================ */

const MARQUEE_ITEMS = [
  'CREATIVE AGENCY', 'BRAND IDENTITY', 'WEB DEVELOPMENT', 'SOCIAL MEDIA',
  'PHOTOGRAPHY', 'VIDEO PRODUCTION', 'DIGITAL ADVERTISING', 'SEO & GROWTH',
];

const WHO_CARDS = [
  {
    icon: 'ri-flashlight-line', title: 'Based in Margao',
    items: [
      'Founded in 2018 with a bold vision to bring world class creative services to Goa',
      'Started from a small godown room and grew into a full creative hub',
      'Built to serve businesses across Goa and the wider Indian market',
      'A homegrown agency with pride in its local roots and national ambitions',
    ],
  },
  {
    icon: 'ri-team-line', title: 'A Tight-Knit Team',
    items: [
      'Over 15 passionate creatives across design, dev, photo, and video',
      'Social media strategists who understand both content and conversion',
      'Every member unified by a shared love for storytelling and results',
      'A culture built on collaboration, trust, and pushing creative limits',
    ],
  },
  {
    icon: 'ri-trophy-line', title: 'Proven Results',
    items: [
      '500+ projects completed across diverse industries and formats',
      '350+ happy clients who trust us with their brand identity',
      '40+ awards recognising creative excellence and campaign impact',
      'Work that speaks through brands grown and campaigns that went viral',
    ],
  },
  {
    icon: 'ri-palette-line', title: 'Full-Service Creative',
    items: [
      'Brand identity, strategy, and visual design under one roof',
      'Web development, app builds, and e-commerce solutions',
      'Social media management and performance driven advertising',
      '360° creative solutions tailored to every stage of growth',
    ],
  },
  {
    icon: 'ri-camera-3-line', title: 'State-of-the-Art Production',
    items: [
      'Professional studio setups for product, portrait, and food shoots',
      'Drones and aerial rigs for cinematic outdoor content',
      'Cinema grade cameras and advanced lighting equipment',
      'In house post production for editing, colour, and motion design',
    ],
  },
  {
    icon: 'ri-global-line', title: 'Local Roots, National Reach',
    items: [
      "Deeply embedded in Goa's hospitality, tourism, and F&B scenes",
      'Campaigns and clients extending across major cities in India',
      'Cultural understanding that gives every brand a genuine local voice',
      'National level creative standards delivered with regional authenticity',
    ],
  },
];

const WHY_CARDS = [
  {
    num: '01', title: 'Maintaining Brand Standards',
    items: [
      'Consistent visual language applied across every touchpoint',
      'Brand guidelines enforced at every stage of production',
      'Uniform tone, colour, and identity across all platforms',
      'Long term brand equity built through discipline and detail',
    ],
  },
  {
    num: '02', title: 'More Creative Than The Rest',
    items: [
      'Bold, original ideas that cut through the noise every time',
      'Multiple creative strategies explored before a single one is chosen',
      'Concepts crafted to surprise, engage, and convert audiences',
      'A team that challenges briefs and pushes creative boundaries',
    ],
  },
  {
    num: '03', title: 'State-of-the-Art Equipment',
    items: [
      'Professional drones for cinematic aerial footage and photography',
      'Full studio setups with controlled lighting and backdrops',
      'Cinema grade cameras for photo, video, and live productions',
      'Highest standard production gear for every project scale',
    ],
  },
  {
    num: '04', title: 'Data-Driven Results',
    items: [
      'Every campaign built on insight, analytics, and audience data',
      'Performance tracked at every step with transparent reporting',
      'Strategies refined in real time to maximise ROI and reach',
      'Reliable delivery backed by a consistent track record of success',
    ],
  },
];

const MANIFESTO_CHAPTERS = [
  {
    key: 'origin', num: '01', label: 'Origin', reverse: false, ghostInText: true,
    image: 'images/manifesto1.jpg', imageAlt: 'company',
    heading: 'Foundations of Resolute Ambition',
    paragraph: 'Established in 2018 within a modest workspace in Margao, Flashlab was founded on a singular premise: that world class creative excellence should be accessible beyond traditional metropolitan hubs. Driven by a lean, resourceful team and a commitment to high caliber storytelling, we proved that visionary ideas require only conviction and craft to flourish.',
    quote: 'Strategic vision is not defined by the space in which it begins, but by the scale of its execution.',
    quoteCite: 'Flashlab Founding Team',
  },
  {
    key: 'culture', num: '02', label: 'Culture', reverse: true, ghostInText: false,
    image: 'images/groupwork expanded.png', imageAlt: 'group of people', imageStyle: { objectFit: 'cover' },
    heading: 'A Studio Built on Trust, Not Hierarchy',
    paragraph: 'Flashlab runs on a flat, open door culture where an intern can pitch an idea next to a creative director and the best concept wins, not the loudest title. We protect time for experimentation, celebrate curiosity over conformity, and treat every brief as a chance to learn something new, together.',
    pills: ['Flat & Open', 'Idea-First', 'Always Learning'],
  },
  {
    key: 'aim', num: '03', label: 'Aim', reverse: false, ghostInText: true,
    image: 'images/manifesto3.jpg', imageAlt: 'Aim',
    heading: 'Purpose Before Polish',
    paragraph: "Our aim isn't just to make things that look good it's to make things that work. Every campaign, identity, and pixel we ship is built to move a real business number: more footfall, more bookings, more recall. We exist to give Goan and Indian brands the creative firepower usually reserved for metro city budgets.",
    quote: "A beautiful campaign that doesn't move the needle is just decoration.",
    quoteCite: 'Flashlab Strategy Desk',
  },
  {
    key: 'goals', num: '04', label: 'Goals', reverse: true, ghostInText: false,
    image: 'images/manifesto4.jpg', imageAlt: 'Goals',
    heading: 'Building What Flashlab Becomes Next',
    paragraph: "We're scaling on purpose growing our in-house production capability, investing in emerging creative technology workflows, and carrying the Flashlab standard beyond Goa's borders. The next chapter is about doing for a thousand brands what we've already done for 350.",
    roadmap: [
      { eyebrow: 'Next', label: 'Expand our studio footprint across India' },
      { eyebrow: 'Ahead', label: 'Launch an in-house creative & tech lab' },
      { eyebrow: 'Always', label: 'Grow from 350 to 1,000 brands served' },
    ],
  },
];

const CLIENTS_BY_YEAR = {
  '2016': [
    { name: 'Cape Town Cafe', logo: 'images/logos/CapeTownCafe.png', desc: 'A laid-back cafe serving all-day comfort food and coffee.' },
    { name: 'Cafe Mambo', logo: 'images/logos/mambo.jpg', desc: 'Iconic beachfront cafe known for sunset vibes and live music.' },
    { name: "Tito's", logo: 'images/logos/TITO.jpg', desc: "Goa's legendary nightlife institution on Baga's party strip." },
    { name: 'Strobe Nightlife', logo: 'images/logos/strobe.jpeg', desc: "High-energy nightlife brand bringing Goa's best DJs to the floor." },
  ],
  '2017': [
    { name: 'The Southern Deck', logo: 'images/logos/southern deck.jpg', desc: 'A boutique bar & kitchen blending coastal charm with craft cocktails.' },
    { name: 'Quicksand Events', logo: 'images/logos/QuickSandEvents.png', desc: "Full-service event management crew behind Goa's biggest gatherings." },
    { name: 'BackstageXchange', logo: 'images/logos/Backstage-Xchange-Logo.png', desc: 'Event and artist management connecting talent with unforgettable shows.' },
    { name: 'Barefeet Easter', logo: 'images/logos/barefeet easter.jpeg', desc: "Goa's beloved Easter festival celebrating music, sand, and sun." },
  ],
  '2018': [
    { name: 'Boca Loca Creatives', logo: 'images/logos/boca loca.jpg', desc: 'A creative studio crafting bold visual identities for Goan brands.' },
    { name: 'Genora Infotech', logo: 'images/logos/genora infotech.png', desc: 'IT solutions and software services powering local businesses.' },
    { name: 'Bull Frog', logo: 'images/logos/bullfrog.jpeg', desc: 'A lively bar known for its eclectic drinks and buzzing crowd.' },
    { name: 'Sochi Beach', logo: 'images/logos/SOCHI.jpg', desc: 'A beachfront shack serving fresh seafood with ocean views.' },
    { name: 'Jamming Goat', logo: 'images/logos/jamming goat.jpeg', desc: 'A music-first cafe where live sessions meet good coffee.' },
    { name: 'The Hangover', logo: 'images/logos/Double Hangover Easter Bash - Logo.png', desc: 'A go-to nightlife spot for late-night beats and cocktails.' },
    { name: 'FC Goa', logo: 'images/logos/fc-goa.png', desc: "Goa's home-grown Indian Super League football club." },
    { name: 'EBS', logo: 'images/logos/ebs.png', desc: "European Bartender School Goa, training the region's next mixologists." },
  ],
  '2019': [
    { name: 'Sochi Beach', logo: 'images/logos/SOCHI.jpg', desc: 'A beachfront shack serving fresh seafood with ocean views.' },
    { name: 'Tulum', logo: 'images/logos/tulum.png', desc: 'A tropical-inspired beach lounge with a Mexican-Caribbean soul.' },
    { name: 'Soul Souffle Creatives', logo: 'images/logos/Soul Souffle.png', desc: 'A dessert-and-cafe concept plating up soulful sweet treats.' },
    { name: 'Deltin', logo: 'images/logos/Deltin-Casino.png', desc: "Goa's premier casino and entertainment resort brand." },
    { name: 'Marriott', logo: 'images/logos/marriots.jpeg', desc: 'Print and poster campaigns for a leading international hotel brand.' },
    { name: 'Tataki', logo: 'images/logos/tataki.png', desc: 'Japanese-inspired dining brought to life through cinematic video.' },
    { name: 'The Hangover', logo: 'images/logos/The Hangover.jpeg', desc: "Reel-first content driving buzz for Goa's nightlife hotspot." },
    { name: 'Krank', logo: 'images/logos/heineken.png', desc: "Heineken's flagship nightlife experience blending music and beer culture." },
  ],
  '2020': [
    { name: 'Flamingos', logo: 'images/logos/flamingos(new).jpeg', desc: 'A pastel-hued beach cafe made for laid-back Goan afternoons.' },
    { name: 'Adinco Distilleries', logo: 'images/logos/adineo distillerirs.png', desc: 'A craft distillery bottling spirits with a distinctly Goan character.' },
    { name: 'Forca Foundation', logo: 'images/logos/forca goa.jpeg', desc: 'A community foundation driving sport and social impact in Goa.' },
    { name: 'Kings Casino', logo: 'images/logos/kingcasino.png', desc: 'A premium gaming and entertainment destination on the water.' },
    { name: 'Tikibab', logo: 'images/logos/tikibab-final.png', desc: 'Tiki-themed bar & kitchen serving tropical cocktails and comfort food.' },
    { name: 'The Hive', logo: 'images/logos/hive.jpeg', desc: "A buzzing co-working and community space for Goa's creators." },
    { name: 'Neuro Space', logo: 'images/logos/Neuro-Space.webp', desc: 'A wellness studio focused on mind, movement, and recovery.' },
    { name: 'Fairtrade', logo: 'images/logos/fairtrade.png', desc: 'Ethically-sourced goods championing fair trade across Goa.' },
    { name: 'Myra Goa', logo: 'images/logos/myra.jpeg', desc: 'A boutique hospitality brand offering curated Goan stays.' },
  ],
  '2021': [
    { name: 'Mickeys', logo: 'images/logos/Mickeys.png', desc: 'A neighbourhood bar serving classic drinks with a local twist.' },
    { name: 'Noaa social dining &mantra', logo: 'images/logos/NOAA Logo.png', desc: 'A neighbourhood bar serving classic drinks with a local twist.' },
    { name: 'YU Hotel', logo: 'images/logos/YU hotel.png', desc: 'A modern hotel brand offering comfort with contemporary design.' },
    { name: 'Borecha', logo: 'images/logos/borecha.png', desc: 'A homegrown beverage brand crafting refreshing local flavours.' },
    { name: 'Barefeet Easter', logo: 'images/logos/barefeet easter.jpeg', desc: "Goa's beloved Easter festival celebrating music, sand, and sun." },
  ],
  '2022': [
    { name: "Bab's Hideout", logo: 'images/logos/babs hideout.png', desc: 'A village bar & kitchen tucked away for good food and better company.' },
    { name: 'Yacht Club', logo: 'images/logos/Yacht  club goa.png', desc: "An exclusive yacht club offering Goa's finest on-water experiences." },
    { name: 'Tinera Stays', logo: 'images/logos/tinera stays.png', desc: 'Boutique homestays offering an authentic slice of Siolim living.' },
    { name: 'World of Wines', logo: 'images/logos/world of wine.png', desc: 'A curated wine destination for tastings and connoisseurs.' },
  ],
  '2023': [
    { name: 'The Origin', logo: 'images/logos/theorigin.png', desc: 'A bar & kitchen rooted in bold flavours and honest storytelling.' },
    { name: 'Dempo College', logo: 'images/logos/dempo college.png', desc: "One of Goa's leading institutions for higher education." },
    { name: 'Bliss Villa', logo: 'images/logos/Bliss villa.png', desc: 'A serene private villa offering a peaceful escape in Goa.' },
    { name: 'Orane', logo: 'images/logos/orane.jpg', desc: "A beauty and wellness academy shaping Goa's next-gen professionals." },
    { name: "Mike's Place", logo: 'images/logos/mikes place white.png', desc: 'A cosy neighbourhood haunt for great food and good vibes.' },
    { name: 'Ziki', logo: 'images/logos/Ziki Logo (Black).png', desc: 'A contemporary dining concept with a playful, modern edge.' },
    { name: 'Feli', logo: 'images/logos/Feli-Logo-Black.png', desc: 'A boutique brand delivering thoughtfully designed everyday essentials.' },
    { name: 'Carina Beach Resort', logo: 'images/logos/Carina beach resort.png', desc: 'A beachfront resort offering relaxed luxury by the Arabian Sea.' },
    { name: 'Robins Ark', logo: 'images/logos/Robins-Ark(logo).png', desc: 'A charming cafe serving comfort food in a cosy, homely setting.' },
  ],
  '2024': [
    { name: 'Cravela Cafe', logo: 'images/logos/Caravel-Logo.png', desc: 'A cosy cafe corner serving all-day brews and comfort bites.' },
    { name: 'House of Hyderabad', logo: 'images/logos/The house of Hyderabad biryani.png', desc: 'Authentic Hyderabadi cuisine bringing royal flavours to Goa.' },
    { name: 'Thalassa', logo: 'images/logos/Thalassa.webp', desc: 'A cliffside Greek taverna famous for sunset views and mezze.' },
    { name: 'Patisserie Victoria', logo: 'images/logos/patisserie.png', desc: 'An artisanal patisserie crafting delicate cakes and pastries.' },
    { name: 'Purple Mint', logo: 'images/logos/purple mint.jpeg', desc: 'A boutique salon and styling studio for the modern Goan.' },
    { name: 'Papillion Salon', logo: 'images/logos/Papiillon-Logo.png', desc: 'A premium salon offering styling and beauty treatments.' },
  ],
  '2025': [
    { name: 'Coco Leni', logo: 'images/logos/cocoleni.jpeg', desc: 'A boutique lifestyle brand with a breezy, coastal aesthetic.' },
    { name: "Club Ricky's", logo: 'images/logos/Club-Rickys-Logo.png', desc: 'A heartfelt beach shack serving comfort food with love.' },
    { name: 'Dwarka Beach Resort', logo: 'images/logos/Dwarka.png', desc: 'A beachfront resort blending comfort with coastal charm.' },
    { name: 'Piccola Roma', logo: 'images/logos/piccola roma.jpeg', desc: 'An intimate Italian trattoria serving authentic Roman classics.' },
    { name: 'Bash Bistro', logo: 'images/logos/bash bishtro.jpeg', desc: 'A vibrant bistro serving globally-inspired plates and cocktails.' },
    { name: 'Finance with Akshay', logo: 'images/logos/akshay.png', desc: 'Personal finance guidance made simple and accessible.' },
    { name: 'Susegad Fragrances', logo: 'images/logos/susegad.png', desc: 'Perfumes capturing the laid-back Goan susegad spirit.' },
    { name: 'Surf House', logo: 'images/logos/Surf-house-logo.png', desc: 'A surf-and-stay resort for wave chasers and sunset lovers.' },
    { name: 'Aadhvay', logo: 'images/logos/aadhvay.jpeg', desc: 'A wellness and lifestyle brand rooted in holistic living.' },
  ],
  '2026': [
    { name: 'Next Level Gym', logo: 'images/logos/Next Level Gym - Logo (1).png', desc: 'A fitness studio built for serious training and real results.' },
    { name: 'Blue Heaven', logo: 'images/logos/Blue Haven Goa.png', desc: 'A tranquil beachside retreat offering an idyllic Goan escape.' },
    { name: 'Hotel Colva Plaza', logo: 'images/logos/colvaplaza.png', desc: "A comfortable stay steps away from Colva's golden sands." },
    { name: 'Inspired Salon', logo: 'images/logos/inspired salon.jpeg', desc: 'A styling studio dedicated to fresh looks and confident clients.' },
    { name: 'Cameron', logo: 'images/logos/CAMRON.png', desc: 'A contemporary lifestyle brand with a bold creative edge.' },
    { name: 'Anoushka', logo: 'images/logos/Anoshka - Logo .png', desc: 'A fashion label crafting elegant, statement-making pieces.' },
    { name: 'E Water', logo: 'images/logos/ewater.png', desc: 'A purified water brand delivering freshness across Goa.' },
  ],
};

const YEARS = [
  { year: '2016', title: 'The Spark — Pre-Launch', tag: 'Foundation', body: "The idea of Flashlab Creative was born. Ankith and Anuraj Kedar identified a gap in Goa's creative market businesses needed world class creative services, and no one was delivering them locally. One of the earliest projects: a cinematic branding video for The SouthDeck, setting the tone for the bold storytelling Flashlab Creative would become known for." },
  { year: '2017', title: 'Building the Blueprint', tag: 'Pre-Launch', body: "Brand identity designed. Business model refined. Flashlab Creative took on early collaborations to build a portfolio before the official launch including video production for The Mambo Halloween Event promo and a cinematic piece covering Max Vangeli's first experience in Goa. By year's end, everything was set for launch." },
  { year: '2018', title: 'Flashlab Creative Officially Founded', tag: 'Year One', body: 'Established in Margao, Goa, starting from a small godown room with passion and purpose. First paying clients onboarded. Projects included Cyrus Berne\'s Ed Sheeran & Chainsmokers "Shape of You" video production, the Ashley + Melita Wedding Film Teaser, and the Five Six Zero 2017 ft. Blasterjaxx event a landmark electronic music production in Goa. The Flashlab Creative era officially began.' },
  { year: '2019', title: 'Building Our Foundation', tag: 'Growth', body: 'Expanded into digital marketing, graphic design, web design, photography, and video production. Key highlights: the FC Goa 2018–19 Jersey Launch Event, a Deltin Casino "Deltin Select" promo, and a fashion film for Pipa Bella featuring Snehal Fernandes. This year established Flashlab Creative as Goa\'s trusted creative partner across sports, hospitality, and lifestyle brands.' },
  { year: '2020', title: 'Resilience & Digital Push', tag: 'Pivot', body: 'Navigated the pandemic by doubling down on digital strategy and content production. Helped local businesses pivot online producing a cinematic branding video for European Bartender School, Goa, and a stunning property shoot for Mystras Assagao. Flashlab Creative emerged stronger, more versatile, and with a wider client base than before.' },
  { year: '2021', title: 'Parashoot Studios Launch', tag: 'New Venture', body: 'Launched Parashoot Studios a dedicated content production arm specialising in weddings, food, aerial, and commercial photography. Armed with cinema grade cameras, professional studio setups, and advanced drones, Parashoot quickly became the go to photography and film partner for Goa\'s premium hospitality and lifestyle brands.' },
  { year: '2022', title: 'Premium Brand Partnerships', tag: 'Major Wins', body: 'Secured major contracts with high profile brands and events. Captured the Goa Experience Stage at Sunburn Goa 2022 for Sunburn x Deltin where music, culture, and visuals collided. Also produced cinematic coverage of the Deltin Life activation at IFFI Goa 2022, with celebrated guests including Rishab Shetty, Ajay Devgn, and Anupam Kher. Campaigns that set new standards in Goa\'s creative industry.' },
  { year: '2023', title: 'Office Expansion & National Games', tag: 'Milestone', body: 'Expanded to G26 Vikrant Complex, Margao a professional, inspiring workspace for the growing team. From a small godown room to a full creative hub. Also delivered comprehensive multi sport media coverage for the National Games 2023 hosted in Goa. More staff, more capabilities, more impact.' },
  { year: '2024', title: 'Record-Breaking Year', tag: 'Peak Year', body: 'One of Flashlab Creative\'s biggest years. Delivered cinematic coverage for Netflix at IFFI 2024 capturing red carpet moments, exclusive talent interviews, and on ground activations. Also covered the Ironman 70.3 Goa for MP Tejasvi Surya, and launched "Your Origin Story" podcast at The Origin Goa. Bold visuals and immersive storytelling defined the year.' },
  { year: '2025', title: '7 Years & Looking Forward', tag: 'Present', body: 'Celebrating 7 years of creativity, innovation, and impact. Delivered a cinematic property showcase for Deltin Daman, and captured the FIDE Chess World Cup 2025 launch in Goa covering the logo and anthem reveal, cultural performances, and key moments with precision and style. With celebrity collaborations and campaigns pushing creative limits, the Flashlab Creative story is far from over.' },
  { year: '2026', title: 'A New Chapter Begins', tag: 'Expanding Forward', body: 'Sample content — final copy to follow. Ten years since that first cinematic video for The SouthDeck, Flashlab Creative keeps growing its roster of hospitality, fitness, and lifestyle brands across Goa — the same bold storytelling instinct, now backed by a decade of experience.' },
].map((yr) => ({ ...yr, clients: CLIENTS_BY_YEAR[yr.year] || [] }));

const CLIENTS_PER_PAGE = 4;

export default function About() {
  /* ------------------------------------------------------------
     SCROLL REVEAL — mirrors main.js's IntersectionObserver over
     .reveal / .reveal-left / .reveal-right elements on this page.
     ------------------------------------------------------------ */
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    targets.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* ------------------------------------------------------------
     MARQUEE — seamless infinite loop (clone once, measure width)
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
     HERO — "Our Story" smooth scroll, offset by the navbar height
     ------------------------------------------------------------ */
  const handleStoryClick = (e) => {
    e.preventDefault();
    const target = document.getElementById('journey');
    if (!target) return;
    const navbarEl = document.getElementById('navbar');
    const offset = navbarEl ? navbarEl.offsetTop + navbarEl.offsetHeight + 8 : 0;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  };

  /* ------------------------------------------------------------
     MANIFESTO — progress rail: active chapter + scroll fill
     ------------------------------------------------------------ */
  const [activeChapter, setActiveChapter] = useState('origin');
  const chapterRefs = useRef({});
  const manifestoBodyRef = useRef(null);
  const railFillRef = useRef(null);

  useEffect(() => {
    const chapters = Object.values(chapterRefs.current).filter(Boolean);
    if (!chapters.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveChapter(entry.target.dataset.chapter);
      });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
    chapters.forEach((ch) => observer.observe(ch));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fill = railFillRef.current;
    const body = manifestoBodyRef.current;
    function updateFill() {
      if (!fill || !body || window.innerWidth <= 960) return;
      const rect = body.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height - vh * 0.4;
      const passed = vh * 0.5 - rect.top;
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
    const target = chapterRefs.current[key];
    if (!target) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const y = target.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  /* ------------------------------------------------------------
     TIMELINE — year tabs + paginated client-logo grid
     ------------------------------------------------------------ */
  const [activeYear, setActiveYear] = useState(0);
  const [pageStates, setPageStates] = useState(() => YEARS.map(() => 0));
  const [switching, setSwitching] = useState(false);
  const [failedLogos, setFailedLogos] = useState({});
  const tabRefs = useRef([]);

  const switchYear = (idx) => {
    setActiveYear(idx);
    const tab = tabRefs.current[idx];
    if (tab) tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  const handleTabsKeyDown = (e) => {
    if (e.key === 'ArrowRight' && activeYear < YEARS.length - 1) switchYear(activeYear + 1);
    if (e.key === 'ArrowLeft' && activeYear > 0) switchYear(activeYear - 1);
  };

  const changePage = (yi, nextPage) => {
    setSwitching(true);
    setTimeout(() => {
      setPageStates((prev) => {
        const next = [...prev];
        next[yi] = nextPage;
        return next;
      });
      setSwitching(false);
    }, 220);
  };

  const handleLogoError = (key) => {
    setFailedLogos((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className="about-page">
      <section className="page-hero" id="home">
        <div className="hero-bg">
          <video className="hero-video" autoPlay muted loop playsInline preload="metadata"
            poster="/images/ideas-video-poster-lightbulbs.jpg">
            <source src="/video/ideas-section-background-video.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="hero-tint-depth"></div>
        <div className="hero-overlay"></div>
        <div className="page-hero-inner reveal">
          <span className="page-hero-eyebrow">&mdash; About Flashlab Creative</span>
          <h1>Where Imagination Meets <em>Reality.</em></h1>
          <p className="page-hero-sub">Based in Margao, Flashlab Creative transforms ideas into impactful stories from a small
            godown to Goa's leading creative agency.</p>
          <div className="hero-btns">
            <a href="#journey" className="btn-primary" onClick={handleStoryClick}>Our Story <i className="ri-arrow-down-line"></i></a>
          </div>
          <div className="hero-meta">
            <div className="hero-meta-item"><strong>500+</strong><span>Projects</span></div>
            <div className="hero-meta-divider"></div>
            <div className="hero-meta-item"><strong>350+</strong><span>Clients</span></div>
            <div className="hero-meta-divider"></div>
            <div className="hero-meta-item"><strong>10 Yrs</strong><span>Since 2016</span></div>
            <div className="hero-meta-divider"></div>
            <div className="hero-meta-item"><strong>40+</strong><span>Awards</span></div>
          </div>
        </div>
      </section>

      <div className="marquee-strip">
        <div className="marquee-track" ref={marqueeTrackRef}>
          {MARQUEE_ITEMS.map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>

      <section className="who-section section">
        <div className="wrap">
          <div className="sec-header centered reveal">
            <span className="sec-eyebrow">&mdash; Who We Are</span>
            <h2 className="sec-heading">A Creative Force<br /><em>BUILT FOR IMPACT!</em></h2>
            <p className="sec-sub">We are artists, strategists, and creators with one shared objective: Deliver quality work every single time.
            </p>
          </div>
          <div className="who-carousel-wrap">
            <div className="who-grid" id="whoGrid">
              {WHO_CARDS.map((card, i) => (
                <div className="who-card reveal" style={{ '--delay': `${i * 0.1}s` }} key={card.title}>
                  <div className="who-card-icon"><i className={card.icon}></i></div>
                  <h3>{card.title}</h3>
                  <ul>
                    {card.items.map((li) => <li key={li}>{li}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="why-section">
        <div className="wrap">
          <div className="sec-header reveal" style={{ maxWidth: 600 }}>
            <span className="sec-eyebrow" style={{ color: 'rgba(255,255,255,.55)' }}>&mdash; Why Collaborate With Us</span>
            <h2 className="sec-heading" style={{ color: '#fff', fontSize: 'clamp(1.4rem,7vw,3rem)' }}>Why Work With <br /><em>FLASHLAB CREATIVE?</em></h2>
            <p className="sec-sub" style={{ color: 'rgba(255,255,255,.65)', fontSize: '.88rem' }}>Our marketing ideas and strategies
              have always led to efficient, measurable results. Here's what sets us apart.</p>
          </div>
          <div className="why-carousel-wrap">
            <div className="why-grid" id="whyGrid">
              {WHY_CARDS.map((card, i) => (
                <div className="why-card reveal" style={{ '--delay': `${i * 0.1}s`, background: 'rgba(15,15,15,0.15)', backdropFilter: 'blur(20px)' }} key={card.title}>
                  <div className="why-card-num">{card.num}</div>
                  <h4>{card.title}</h4>
                  <ul>
                    {card.items.map((li) => <li key={li}>{li}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AGENCY MANIFESTO — Origin / Culture / Aim / Goals */}
      <section className="manifesto-section" id="manifesto">
        <div className="wrap">
          <div className="sec-header centered reveal">
            <span className="sec-eyebrow">&mdash; What Drives Us</span>
            <h2 className="sec-heading">The Flashlab <em>Manifesto</em></h2>
            <p className="sec-sub">Four chapters, one agency the story, the culture, the purpose and the ambition
              behind every project we ship.</p>
          </div>

          <div className="manifesto-body" ref={manifestoBodyRef}>
            <nav className="manifesto-rail" id="manifestoRail" aria-label="Manifesto chapters">
              <div className="manifesto-rail-line"><span className="manifesto-rail-fill" id="manifestoRailFill" ref={railFillRef}></span></div>
              {MANIFESTO_CHAPTERS.map((ch) => (
                <a
                  key={ch.key}
                  href={`#chapter-${ch.key}`}
                  className={`manifesto-rail-item${activeChapter === ch.key ? ' active' : ''}`}
                  data-chapter={ch.key}
                  aria-current={activeChapter === ch.key ? 'true' : undefined}
                  onClick={(e) => handleRailClick(e, ch.key)}
                >
                  <span className="manifesto-rail-dot"></span><span className="manifesto-rail-label">{ch.label}</span>
                </a>
              ))}
            </nav>

            <div className="manifesto-chapters">
              {MANIFESTO_CHAPTERS.map((ch) => {
                const ghost = <span className="manifesto-ghost" aria-hidden="true">{ch.label}</span>;
                return (
                  <article
                    key={ch.key}
                    className={`manifesto-chapter${ch.reverse ? ' reverse' : ''} reveal`}
                    id={`chapter-${ch.key}`}
                    data-chapter={ch.key}
                    ref={(el) => { chapterRefs.current[ch.key] = el; }}
                  >
                    {!ch.ghostInText && ghost}
                    <div className={`manifesto-visual mv-${ch.key}`}>
                      <img src={ch.image} alt={ch.imageAlt} style={ch.imageStyle} />
                    </div>
                    <div className="manifesto-text">
                      {ch.ghostInText && ghost}
                      <span className="manifesto-tag">Chapter {ch.num} &mdash; {ch.label}</span>
                      <h3>{ch.heading}</h3>
                      <p>{ch.paragraph}</p>
                      {ch.quote && (
                        <blockquote className="manifesto-quote">&ldquo;{ch.quote}&rdquo;<cite>&mdash; {ch.quoteCite}</cite></blockquote>
                      )}
                      {ch.pills && (
                        <div className="manifesto-pills">
                          {ch.pills.map((p) => <span className="manifesto-pill" key={p}>{p}</span>)}
                        </div>
                      )}
                      {ch.roadmap && (
                        <div className="manifesto-roadmap">
                          {ch.roadmap.map((r, i) => (
                            <React.Fragment key={r.eyebrow}>
                              <div className="mr-item">
                                <span className="mr-eyebrow">{r.eyebrow}</span>
                                <span className="mr-label">{r.label}</span>
                              </div>
                              {i < ch.roadmap.length - 1 && <div className="mr-divider"></div>}
                            </React.Fragment>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="timeline-section section" id="journey">
        <div className="wrap">
          <div className="sec-header centered reveal">
            <span className="sec-eyebrow">&mdash; Our Journey</span>
            <h2 className="sec-heading">Creating Magic WITH <em>FLASH.</em></h2>
            <p className="sec-sub" style={{ fontSize: '.88rem' }}>
              From the commercial heart of Goa to global stages, our journey is defined by the success stories of the brands we've built.
              Through flagship case studies like <strong>The Southern Deck</strong> and <strong>Mayfair Resorts</strong>,
              we demonstrate a decade long evolution of strategy and technical precision transforming bold ideas
              into industry leading realities.
            </p>
          </div>

          <div className="year-tabs" id="yearTabs" onKeyDown={handleTabsKeyDown}>
            {YEARS.map((yr, i) => (
              <button
                key={yr.year}
                type="button"
                ref={(el) => { tabRefs.current[i] = el; }}
                className={`year-tab${i === activeYear ? ' active' : ''}`}
                onClick={() => switchYear(i)}
              >
                {yr.year}
              </button>
            ))}
          </div>

          <div id="yearPanels">
            {YEARS.map((yr, yi) => {
              const total = yr.clients.length;
              const pages = Math.max(1, Math.ceil(total / CLIENTS_PER_PAGE));
              const page = ((pageStates[yi] % pages) + pages) % pages;
              const start = page * CLIENTS_PER_PAGE;
              const pageClients = yr.clients.slice(start, start + CLIENTS_PER_PAGE);

              return (
                <div className={`year-panel${yi === activeYear ? ' active' : ''}`} key={yr.year}>
                  <div className="year-panel-header">
                    <div className="year-big">{yr.year}</div>
                    <div className="year-text-block">
                      <span className="year-tag"><i className="ri-map-pin-2-line"></i>{yr.tag}</span>
                      <h3 className="year-title">{yr.title}</h3>
                      <p className="year-body">{yr.body}</p>
                    </div>
                  </div>
                  <div className="yr-clients-wrap">
                    <div className="yrc-section-label"><i className="ri-team-line"></i> Clients We Worked With</div>
                    <div className={`yr-clients${pages <= 1 ? ' single-page' : ''}`} data-year-idx={yi}>
                      <button className="yrc-nav yrc-prev" aria-label="Previous logos"
                        onClick={() => changePage(yi, (page - 1 + pages) % pages)}>
                        <i className="ri-arrow-left-s-line"></i>
                      </button>
                      <div className={`yrc-grid${switching && yi === activeYear ? ' switching' : ''}`}>
                        {pageClients.map((c) => {
                          const key = `${yr.year}-${c.name}`;
                          const failed = failedLogos[key];
                          return (
                            <div className="yrc-card" key={key}>
                              <div className={`yrc-logo-wrap${failed ? ' yrc-fallback' : ''}`}>
                                {!failed && (
                                  <img src={c.logo} alt={c.name} onError={() => handleLogoError(key)} />
                                )}
                                <span className="yrc-fallback-text">{c.name}</span>
                                <div className="yrc-overlay"><p>{c.desc}</p></div>
                              </div>
                              <div className="yrc-name">{c.name}</div>
                            </div>
                          );
                        })}
                      </div>
                      <button className="yrc-nav yrc-next" aria-label="More logos"
                        onClick={() => changePage(yi, (page + 1) % pages)}>
                        <i className="ri-arrow-right-s-line"></i>
                      </button>
                    </div>
                    {pages > 1 && (
                      <div className="yrc-dots">
                        {Array.from({ length: pages }).map((_, di) => (
                          <button
                            key={di}
                            className={`yrc-dot${di === page ? ' active' : ''}`}
                            data-page={di}
                            aria-label={`Logos page ${di + 1}`}
                            onClick={() => changePage(yi, di)}
                          ></button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="join-cta">
        <span className="sec-eyebrow" style={{ justifyContent: 'center', display: 'flex' }}>&mdash; Let's Create Together</span>
        <h2>Have a project in mind? <em>Let's talk.</em></h2>
        <p>Based in Margao, Goa serving clients locally and nationally. We'd love to hear your idea.</p>
        <div className="join-btns">
          <Link to="/connect" className="btn-primary">Start a Project <i className="ri-arrow-right-line"></i></Link>
          <Link to="/team" className="btn-ghost">Meet the Team <i className="ri-team-line"></i></Link>
        </div>
      </div>
    </div>
  );
}
