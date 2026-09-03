import React, { useEffect, useState } from 'react';
import './Connect.css';

/* ============================================================
   STATIC DATA — transcribed from connect.html
   ============================================================ */

const HERO_SOCIALS = [
  { href: 'https://www.instagram.com/flashlab.creative', icon: 'ri-instagram-line' },
  { href: 'https://www.linkedin.com/company/flashlabcreative/', icon: 'ri-linkedin-fill' },
  { href: 'https://x.com/theflashlab', icon: 'ri-twitter-x-line' },
  { href: 'https://www.facebook.com/share/1BYmzHhn1o/', icon: 'ri-facebook-fill' },
];

const CONTACT_INFO = [
  {
    key: 'email',
    icon: 'ri-mail-fill',
    label: 'Email',
    content: <a href="mailto:contact@flashlabcreative.com">contact@flashlabcreative.com</a>,
  },
  {
    key: 'address',
    icon: 'ri-map-pin-2-fill',
    label: 'Address',
    content: (
      <a href="https://www.google.com/maps/search/Flashlab+Creative+Margao+Goa" target="_blank" rel="noopener noreferrer">
        G26 Vikrant Complex,<br />Malbhat, Margao, Goa 403601
      </a>
    ),
  },
  {
    key: 'phone',
    icon: 'ri-phone-fill',
    label: 'Phone',
    content: (
      <>
        <a href="tel:+919923580022">+91 99235 80022</a><br />
        <a href="tel:+919923580023">+91 99235 80023</a>
      </>
    ),
  },
  {
    key: 'hours',
    icon: 'ri-time-fill',
    label: 'Working Hours',
    content: <p>10:00 am &mdash; 06:00 pm<br />Monday &mdash; Saturday</p>,
  },
];

const MAP_LOCATIONS = [
  {
    key: 'flashlab',
    delay: '0.1s',
    eyebrow: '01 — Creative Agency',
    title: 'Flashlab Creative',
    icon: 'ri-flashlight-line',
    isLogo: false,
    iconStyle: undefined,
    address: <>G26 Vikrant Complex, Malbhat,<br />Margao,South Goa &mdash; 403601</>,
    mapSrc: 'https://maps.google.com/maps?q=15.2703639,73.964001&t=m&z=17&output=embed&iwloc=near',
    mapTitle: 'Flashlab Creative',
    directionsHref: 'https://www.google.com/maps/place/Flashlab+Creative/@15.2703639,73.964001,17z',
    btnStyle: undefined,
    btnHover: null,
  },
  {
    key: 'parashoot',
    delay: '0.2s',
    eyebrow: '02 — Production Studio',
    title: 'Parashoot Studio',
    icon: 'ri-camera-line',
    isLogo: false,
    iconStyle: { background: 'rgba(245,109,67,0.12)', color: 'var(--accent2)' },
    address: <>G26 Vikrant Complex, Malbhat,<br />Margao,South Goa &mdash; 403601</>,
    mapSrc: 'https://maps.google.com/maps?q=15.2703639,73.964001&t=m&z=17&output=embed&iwloc=near',
    mapTitle: 'Parashoot Studio',
    directionsHref: 'https://www.google.com/maps/place/Flashlab+Creative/@15.2703639,73.964001,17z',
    btnStyle: { background: 'rgba(245,109,67,0.1)', color: 'var(--accent2)', borderColor: 'rgba(245,109,67,0.25)' },
    btnHover: { background: 'var(--accent2)', color: '#fff' },
  },
  {
    key: 'cyber',
    delay: '0.3s',
    eyebrow: '03 — Web & IoT',
    title: 'Cyber Creative',
    icon: 'ri-code-s-slash-line',
    isLogo: true,
    iconStyle: { background: 'rgba(99,102,241,0.12)', color: '#6366f1' },
    address: <>G26 Vikrant Complex, Malbhat,<br />Margao,South Goa &mdash; 403601</>,
    mapSrc: 'https://maps.google.com/maps?q=15.2703639,73.964001&t=m&z=17&output=embed&iwloc=near',
    mapTitle: 'Flashlab Creative',
    directionsHref: 'https://www.google.com/maps/place/Flashlab+Creative/@15.2703639,73.964001,17z',
    btnStyle: undefined,
    btnHover: null,
  },
];

/* EmailJS credentials — same values used in js/pages/connect.js */
const EMAILJS_PUBLIC_KEY = '9AcMTpYMO7ViRTRMK';
const EMAILJS_SERVICE_ID = 'service_ugavxkq';
const EMAILJS_TEMPLATE_ID = 'template_4dptoed';
const EMAILJS_SDK_SRC = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';

export default function Connect() {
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
     HERO IMAGE PLACEHOLDER — mirrors connect.js's load/error
     listeners on the hero image plus the inline onerror handler.
     ------------------------------------------------------------ */
  const [heroImgLoaded, setHeroImgLoaded] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  /* ------------------------------------------------------------
     EMAILJS INIT — loads the SDK the same way connect.html's
     <script src="...email.min.js"> did, then initializes it.
     ------------------------------------------------------------ */
  useEffect(() => {
    if (window.emailjs) {
      window.emailjs.init(EMAILJS_PUBLIC_KEY);
      return;
    }
    let script = document.querySelector(`script[src="${EMAILJS_SDK_SRC}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = EMAILJS_SDK_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
    const handleLoad = () => window.emailjs && window.emailjs.init(EMAILJS_PUBLIC_KEY);
    script.addEventListener('load', handleLoad);
    return () => script.removeEventListener('load', handleLoad);
  }, []);

  /* ------------------------------------------------------------
     CONTACT FORM — reimplements the submit handler in
     js/pages/connect.js as React state.
     ------------------------------------------------------------ */
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    enquiry: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [formNote, setFormNote] = useState('');
  const [formNoteType, setFormNoteType] = useState('');
  const [showThankyou, setShowThankyou] = useState(false);
  const [thankyouLeaving, setThankyouLeaving] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  const handleFieldChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const mobile = formData.mobile.trim();
    const email = formData.email.trim();
    const enquiry = formData.enquiry;
    const message = formData.message.trim();

    if (!name || !mobile || !email || !enquiry) {
      setFormNote('Please fill in all required fields.');
      setFormNoteType('error');
      return;
    }

    setSending(true);
    setFormNote('');
    setFormNoteType('');

    if (!window.emailjs) {
      setSending(false);
      setFormNote('Something went wrong. Please try again.');
      setFormNoteType('error');
      return;
    }

    window.emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, { name, email, mobile, enquiry, message })
      .then(() => {
        setSubmittedName(name);
        setShowThankyou(true);
        setSending(false);

        setTimeout(() => {
          setThankyouLeaving(true);
          setTimeout(() => {
            setShowThankyou(false);
            setThankyouLeaving(false);
            setFormData({ name: '', mobile: '', email: '', enquiry: '', message: '' });
          }, 500);
        }, 3500);
      })
      .catch((err) => {
        setSending(false);
        setFormNote('Something went wrong. Please try again.');
        setFormNoteType('error');
        console.error('EmailJS error:', err);
      });
  };

  /* ------------------------------------------------------------
     SIDEBAR SOCIALS HOVER — mirrors the inline onmouseover /
     onmouseout handlers on the hero sidebar social icons.
     ------------------------------------------------------------ */
  const handleSocialEnter = (e) => {
    e.currentTarget.style.borderColor = 'var(--accent)';
    e.currentTarget.style.color = 'var(--accent)';
  };
  const handleSocialLeave = (e) => {
    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
    e.currentTarget.style.color = 'var(--muted)';
  };

  /* ------------------------------------------------------------
     MAP DIRECTIONS BUTTON HOVER — mirrors the Parashoot Studio
     card's inline onmouseover / onmouseout handlers.
     ------------------------------------------------------------ */
  const handleMapBtnEnter = (loc) => (e) => {
    if (!loc.btnHover) return;
    e.currentTarget.style.background = loc.btnHover.background;
    e.currentTarget.style.color = loc.btnHover.color;
  };
  const handleMapBtnLeave = (loc) => (e) => {
    if (!loc.btnHover) return;
    e.currentTarget.style.background = loc.btnStyle.background;
    e.currentTarget.style.color = loc.btnStyle.color;
  };

  return (
    <>
      {/* ===== HERO — HAPPY TO ASSIST ===== */}
      <section className="hero-section">
        <div className="hero-noise"></div>

        {/* Social sidebar positioned absolutely to the left */}
        <div
          className="sidebar-socials reveal"
          style={{
            '--delay': '0.5s',
            position: 'absolute',
            left: '3%',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '20px',
            zIndex: 10,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <div style={{ width: '6px', height: '6px', background: 'var(--accent)', borderRadius: '50%' }}></div>
            <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.2)' }}></div>
            <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontSize: '0.75rem', letterSpacing: '2px', color: 'var(--muted)', textTransform: 'uppercase', marginTop: '10px' }}>Follow Us</span>
          </div>
          {HERO_SOCIALS.map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--muted)',
                textDecoration: 'none',
                transition: 'all 0.3s',
              }}
              onMouseEnter={handleSocialEnter}
              onMouseLeave={handleSocialLeave}
            >
              <i className={s.icon}></i>
            </a>
          ))}
        </div>

        <div className="hero-inner">

          <div className="hero-left">
            <h1 className="hero-title reveal" style={{ '--delay': '0.1s', textTransform: 'uppercase' }}>
              GET IN TOUCH<br />
              <span style={{ color: 'var(--accent2)', fontFamily: 'var(--font-head)', fontWeight: 700 }}>WITH US.</span>
            </h1>

            <p className="hero-desc reveal" style={{ '--delay': '0.2s' }}>
              Have a project in mind or need expert guidance? Get in touch with our team to discuss your requirements. We're
              here to understand your goals, answer your questions, and provide tailored solutions that help your brand
              grow. Fill out the form and we'll connect with you shortly.
            </p>

            <div className="hero-info-cards reveal" style={{ '--delay': '0.4s' }}>
              <div className="info-card" style={{ gridColumn: '1 / -1' }}>
                <div className="info-card-icon"><i className="ri-user-star-line"></i></div>
                <div className="info-card-text">
                  <h5>Speak Directly to the Founder</h5>
                  <p>Got a bold idea or a burning question? Skip the queue <br />
                    <a href="mailto:ankith@flashlabcreative.com" style={{ color: 'var(--accent2)', fontWeight: 600, fontSize: '0.88rem', letterSpacing: '0.3px' }}>ankith@flashlabcreative.com</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-right reveal-right" style={{ transform: 'translateY(-30px)' }}>
            <div className="hero-image-frame">
              <img
                src="/images/two-women-working-with-laptop-documents.png"
                alt="Flashlab Creative Team"
                style={heroImgFailed ? { display: 'none' } : undefined}
                onLoad={() => setHeroImgLoaded(true)}
                onError={() => setHeroImgFailed(true)}
              />
              <div className="hero-image-placeholder" id="hero-placeholder" style={{ display: heroImgFailed ? 'flex' : 'none' }}>
                <div className="big-bolt"><i className="ri-flashlight-line"></i></div>
                <p>Flashlab Creative</p>
              </div>
              <div className="hero-image-placeholder" id="hero-placeholder-default" style={{ display: heroImgLoaded ? 'none' : undefined }}>
                <div className="big-bolt"><i className="ri-flashlight-line"></i></div>
                <p>Flashlab Creative</p>
              </div>
            </div>
            <div className="hero-pill">
              <span className="dot"></span>
              Available for new projects
            </div>
          </div>

        </div>
      </section>

      {/* ===== CONTACT DETAILS + FORM ===== */}
      <section className="contact-section" id="connect" style={{ paddingBottom: '20px' }}>
        <div className="wrap">
          <div className="contact-grid">

            <div className="contact-details reveal-left">
              <div className="contact-details-head">
                <h2 className="sec-heading" style={{ fontSize: 'clamp(2rem,4vw,3.2rem)' }}>Contact<br /><em>Details.</em></h2>
                <p>Reach out through any of the channels below we'd love to hear from you and will respond promptly.</p>
              </div>

              <div className="contact-info-list">
                {CONTACT_INFO.map((item) => (
                  <div className="ci-item" key={item.key}>
                    <div className="ci-icon"><i className={item.icon}></i></div>
                    <div className="ci-content">
                      <h5>{item.label}</h5>
                      {item.content}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CONTACT FORM */}
            <div className="contact-form-wrap reveal-right">
              <h3 className="form-title">Send a Message</h3>
              <p className="form-subtitle">Fill out the form &mdash; your details will be sent directly to our team.</p>

              {!showThankyou && (
                <form id="contactForm" noValidate onSubmit={handleSubmit}>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Name <span className="req">*</span></label>
                      <input
                        type="text"
                        id="field-name"
                        placeholder="Your Name"
                        required
                        value={formData.name}
                        onChange={handleFieldChange('name')}
                      />
                    </div>
                    <div className="form-group">
                      <label>Mobile Number <span className="req">*</span></label>
                      <input
                        type="tel"
                        id="field-mobile"
                        placeholder="Mobile Number"
                        required
                        value={formData.mobile}
                        onChange={handleFieldChange('mobile')}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Email <span className="req">*</span></label>
                      <input
                        type="email"
                        id="field-email"
                        placeholder="you@email.com"
                        required
                        value={formData.email}
                        onChange={handleFieldChange('email')}
                      />
                    </div>
                    <div className="form-group">
                      <label>Enquiry Type <span className="req">*</span></label>
                      <select
                        id="field-enquiry"
                        required
                        value={formData.enquiry}
                        onChange={handleFieldChange('enquiry')}
                      >
                        <option value="" disabled>Select</option>
                        <option value="Career &amp; Internship">Careers &amp; Internship</option>
                        <option value="Start A Project">Start A Project</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Message</label>
                    <textarea
                      id="field-message"
                      placeholder="Tell us about your project or enquiry..."
                      value={formData.message}
                      onChange={handleFieldChange('message')}
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-submit" id="formBtn" style={{ background: 'var(--accent)', color: '#0a0a0f' }} disabled={sending}>
                    {sending ? (
                      <><i className="ri-loader-4-line"></i> Sending&hellip;</>
                    ) : (
                      <><i className="ri-mail-send-line"></i> Send Message</>
                    )}
                  </button>
                  <p className={`form-note${formNoteType ? ' ' + formNoteType : ''}`} id="formNote">{formNote}</p>
                </form>
              )}

              {/* THANK YOU BOX (shown after successful submission) */}
              <div className={`form-thankyou${showThankyou ? ' active' : ''}${thankyouLeaving ? ' leaving' : ''}`} id="formThankyou">
                <div className="ty-icon"><i className="ri-checkbox-circle-fill"></i></div>
                <h4 className="ty-heading">Message Sent!</h4>
                <p className="ty-body">Thanks for reaching out, <strong id="ty-name">{submittedName}</strong>. We'll be in touch with you shortly.</p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ===== MAP ===== */}
      <section className="map-section">
        <div className="map-section-inner">
          <div className="map-header reveal" style={{ paddingTop: '30px', textAlign: 'center' }}>
            <h2 className="sec-heading" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)' }}>We are based in <em>South, Goa</em></h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.95rem', marginTop: '12px', maxWidth: '480px', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.7 }}>Three locations, one creative family find us across Goa.</p>
          </div>

          <div className="map-three-grid">
            {MAP_LOCATIONS.map((loc) => (
              <div className="map-card reveal" style={{ '--delay': loc.delay }} key={loc.key}>
                <div className="map-card-header">
                  <div className={loc.isLogo ? 'map-card-logo' : 'map-card-icon'} style={loc.iconStyle}>
                    <i className={loc.icon}></i>
                  </div>
                  <div>
                    <div className="map-card-eyebrow">{loc.eyebrow}</div>
                    <h3 className="map-card-title">{loc.title}</h3>
                  </div>
                </div>
                <div className="map-card-address">
                  <i className="ri-map-pin-2-fill"></i>
                  <span>{loc.address}</span>
                </div>
                <div className="map-card-embed">
                  <iframe
                    loading="lazy"
                    src={loc.mapSrc}
                    title={loc.mapTitle}
                    aria-label={`${loc.mapTitle} location map`}
                  ></iframe>
                </div>
                <a
                  href={loc.directionsHref}
                  target="_blank"
                  rel="noopener"
                  className="map-card-btn"
                  style={loc.btnStyle}
                  onMouseEnter={handleMapBtnEnter(loc)}
                  onMouseLeave={handleMapBtnLeave(loc)}
                >
                  <i className="ri-navigation-fill"></i> Get Directions
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
