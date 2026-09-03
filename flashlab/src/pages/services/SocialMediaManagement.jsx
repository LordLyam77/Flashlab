import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './SocialMediaManagement.css';

/* ============================================================
   STATIC DATA — transcribed from html/services/social-media-management.html
   ============================================================ */

const MARQUEE_ITEMS = [
  'Instagram',
  'Facebook',
  'LinkedIn',
  'X / Twitter',
  'YouTube',
  'Content Calendars',
  'Reels & Shorts',
  'Community Management',
  'Performance Reporting',
  'Brand Strategy',
];

const PLATFORM_CARDS = [
  {
    icon: 'ri-instagram-line',
    title: 'Instagram',
    desc: 'Engaging content, strategic posting, and community management designed to grow your brand and connect with the right audience.',
    num: '01',
  },
  {
    icon: 'ri-facebook-circle-line',
    title: 'Facebook',
    desc: 'Strategic content and audience engagement that strengthen your brand presence and drive meaningful interactions across Facebook.',
    num: '02',
  },
  {
    icon: 'ri-linkedin-box-line',
    title: 'LinkedIn',
    desc: 'Professional content strategies that build brand authority, engage your network, and create valuable business connections.',
    num: '03',
  },
  {
    icon: 'ri-twitter-x-line',
    title: 'X / Twitter',
    desc: 'Timely, engaging content and conversations that keep your brand relevant, visible, and connected with your audience.',
    num: '04',
  },
  {
    icon: 'ri-youtube-line',
    title: 'YouTube',
    desc: 'Strategic video content designed to capture attention, build your audience, and turn views into meaningful brand engagement.',
    num: '05',
  },
  {
    icon: 'ri-pinterest-line',
    title: 'Pinterest',
    desc: 'Visually engaging content and strategic pinning that increase brand discovery, inspire audiences, and drive traffic to your platforms.',
    num: '06',
  },
  {
    icon: 'ri-video-line',
    title: 'Reels & Shorts',
    desc: 'Short-form videos crafted to capture attention, boost engagement, and keep your brand relevant in today’s fast-moving feeds.',
    num: '07',
  },
  {
    icon: 'ri-bar-chart-2-line',
    title: 'Performance Reports',
    desc: 'Clear, data-driven reports tracking reach, engagement, growth, and the metrics that matter to your social media performance.',
    num: '08',
  },
];

const WORK_IMAGES = [
  {
    src: '/images/smm page 1.jpg.jpeg',
    fallback: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=700&q=80',
    alt: 'Social Media Campaign',
    label: 'Social Media Campaign',
  },
  {
    src: '/images/smm page 2.jpg.jpeg',
    fallback: 'https://images.unsplash.com/photo-1611162616305-c69b3037f7ba?auto=format&fit=crop&w=700&q=80',
    alt: 'Content Creation',
    label: 'Content Creation',
  },
];

const CONTENT_CARDS = [
  {
    icon: 'ri-calendar-line',
    title: 'Planned with Purpose',
    desc: 'We plan every post with purpose building content calendars that keep your brand consistent, timely, and always one step ahead of the conversation in your industry.',
  },
  {
    icon: 'ri-eye-line',
    title: 'Designed to Stop Scrolling',
    desc: 'Every piece of content we create is designed to stop the scroll combining sharp visuals, compelling copy, and platform-specific formatting to drive real engagement and results.',
  },
  {
    icon: 'ri-shake-hands-line',
    title: 'Hands-On, Every Step',
    desc: 'Unlike agencies that post and disappear, Flashlab Creative stays hands-on from brief to publish. We monitor, engage, report, and refine always focused on your best possible outcome.',
  },
];

const DIFF_ITEMS = [
  {
    num: '01',
    title: '100% Original Content',
    desc: 'No templates. No recycled copy. Every post, caption, and visual is crafted exclusively for your brand from scratch.',
  },
  {
    num: '02',
    title: 'Platform-Native Strategy',
    desc: 'We tailor format, tone, and timing to each platform what works on Instagram is never copy-pasted to LinkedIn.',
  },
  {
    num: '03',
    title: 'Real Community Management',
    desc: 'We monitor your channels daily, respond in your brand voice, and keep your audience engaged between posts.',
  },
  {
    num: '04',
    title: 'Transparent Reporting',
    desc: "Monthly performance reports with clear metrics reach, engagement, growth, and what we're doing next to improve.",
  },
];

const FAQS = [
  {
    q: 'Which social media platforms do you manage?',
    a: 'We manage Instagram, Facebook, LinkedIn, X (Twitter), YouTube, and Pinterest. We always recommend the platforms that make the most sense for your specific audience and business goals not just every platform for the sake of it.',
  },
  {
    q: 'Do you create the content or do we?',
    a: 'We handle everything. Our in-house team of designers, videographers, and copywriters produce all content from scratch tailored entirely to your brand. You simply review, approve, and watch your channels grow.',
  },
  {
    q: 'Will we have a say in what gets posted?',
    a: 'Absolutely. We share a full content calendar with you every month before anything goes live. You review, request changes, and give final approval you are always in control of what represents your brand.',
  },
  {
    q: 'Do you respond to comments and messages?',
    a: "Yes. Community management is a core part of what we do. We monitor your channels daily, respond to comments and messages in your brand's tone of voice, and flag anything important directly to you.",
  },
  {
    q: 'Do you work with clients outside Goa?',
    a: "Absolutely. While we're proudly based in Margao, Goa, we work with clients across India and internationally. Our digital-first process means geography is never a barrier everything from brief to delivery happens seamlessly online.",
  },
];

export default function SocialMediaManagement() {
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
    <div className="social-media-management-page">
      {/* --------------------------------------
           PAGE HERO
      -------------------------------------- */}
      <section className="page-hero" style={{ paddingTop: '220px' }}>
        <div className="wrap hero-inner">
          <div className="hero-eyebrow reveal">
            <span></span>Service Detail
          </div>
          <h1 className="reveal" style={{ transitionDelay: '0.1s' }}>
            Social <em>Media</em>
            <br />
            Management
          </h1>
          <p className="page-hero-sub reveal" style={{ transitionDelay: '0.2s' }}>
            Your social media should feel like your brand, not like a template. We handle the
            strategy, content, creatives, posting and day-to-day management to keep your pages
            active, relevant and worth following.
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
                src="/images/Website-Akshay Gothem.jpeg"
                alt="Social Media Management"
              />
              <div className="img-badge">
                <strong>350+</strong>
                <span>Clients</span>
              </div>
            </div>
            <div className="overview-content reveal" style={{ transitionDelay: '0.15s' }}>
              <div className="sec-eyebrow">
                <span></span>Service Overview
              </div>
              <h2 className="sec-heading" style={{ marginBottom: '20px' }}>
                Where Your Brand
                <br />
                <em>Lives Grows.</em>
              </h2>
              <p>
                At Flashlab Creative, we know that social media is no longer optional it is where
                your brand lives, breathes, and builds trust with the people who matter most. Our
                social media management team handles everything from monthly content calendars and
                scroll-stopping creative to daily community engagement and in-depth performance
                reporting.
              </p>
              <p>
                We don't just post content we build a presence that your audience genuinely
                connects with and keeps coming back to. Whether you are starting from zero or
                looking to breathe new life into existing channels, we craft a strategy built
                specifically around your brand, your audience, and your goals.
              </p>
              <Link to="/connect" className="btn-primary">
                Start a Project <i className="ri-arrow-right-up-line"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           WHAT WE MANAGE — platform icon grid
      -------------------------------------- */}
      <section className="section section-alt">
        <div className="wrap" style={{ marginBottom: '48px' }}>
          <div className="centered reveal">
            <div className="sec-eyebrow">
              <span></span>What We Manage
            </div>
            <h2 className="sec-heading">
              Every Platform, <em>Covered</em>
            </h2>
          </div>
        </div>
        <div className="wrap">
          <div className="design-grid reveal">
            {PLATFORM_CARDS.map((card) => (
              <div className="design-card" key={card.title}>
                <div className="design-card-icon">
                  <i className={card.icon}></i>
                </div>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
                <div className="design-card-num">{card.num}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------
           OUR WORK — image pair + content cards
      -------------------------------------- */}
      <section className="section">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: '48px' }}>
            <div className="sec-eyebrow">
              <span></span>Our Work
            </div>
            <h2 className="sec-heading">
              Content That
              <br />
              <em>Stops the Scroll</em>
            </h2>
          </div>

          <div className="img-pair reveal">
            {WORK_IMAGES.map((img) => (
              <div className="img-pair-item" key={img.label}>
                <img src={img.src} alt={img.alt} onError={handleImgError(img.fallback)} />
                <div className="img-pair-label">{img.label}</div>
              </div>
            ))}
          </div>

          <div className="content-cards reveal">
            {CONTENT_CARDS.map((card) => (
              <div className="content-card" key={card.title}>
                <div className="content-card-icon">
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
           WHAT MAKES US DIFFERENT — two-col layout
      -------------------------------------- */}
      <section className="section section-alt">
        <div className="wrap">
          <div className="diff-grid">
            <div className="diff-img reveal">
              <img
                src="/images/smm page 3.jpg.jpeg"
                alt="What Makes Flashlab Creative Different"
                onError={handleImgError(
                  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80'
                )}
              />
              <div className="diff-tag">Our Edge</div>
            </div>
            <div className="reveal" style={{ transitionDelay: '0.15s' }}>
              <div className="sec-eyebrow">
                <span></span>What Makes Us Different
              </div>
              <h2 className="sec-heading" style={{ marginBottom: '16px' }}>
                Built <em>Exclusively</em>
                <br />
                for Your Brand
              </h2>
              <p
                style={{
                  fontSize: '0.97rem',
                  color: 'var(--text2)',
                  lineHeight: 1.78,
                  marginBottom: '20px',
                }}
              >
                Most agencies recycle the same tired content templates across every client they
                manage. At Flashlab Creative, every piece of content we create is made exclusively
                for your brand rooted in your tone of voice, your audience's behaviour, and what is
                actually trending on each platform.
              </p>
              <div className="diff-list">
                {DIFF_ITEMS.map((item) => (
                  <div className="diff-item" key={item.num}>
                    <div className="diff-num">{item.num}</div>
                    <div>
                      <h5>{item.title}</h5>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------
           FAQ
      -------------------------------------- */}
      <section className="section" style={{ padding: '72px 0 88px' }}>
        <div className="wrap">
          <div className="centered reveal" style={{ marginBottom: '40px' }}>
            <div className="sec-eyebrow">
              <span></span>Got Questions?
            </div>
            <h2 className="sec-heading">
              Frequently Asked <em>Questions</em>
            </h2>
            <p className="sec-sub">
              Everything you need to know about our Social Media Management service.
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
          Ready to Grow Your <em>Social Presence?</em>
        </h2>
        <p>Let's build a social media strategy that turns followers into fans and fans into customers.</p>
        <Link to="/connect" className="btn-dark">
          Start a Project <i className="ri-arrow-right-up-line"></i>
        </Link>
      </div>
    </div>
  );
}
