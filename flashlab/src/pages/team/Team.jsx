import { Fragment, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Team.css";

const FOUNDERS = [
  {
    name: "Ankith Kedar",
    role: "Founder & Creative Director",
    initials: "AK",
    color: "green",
    gradient: "linear-gradient(160deg,#052e16,#14532d,#16a34a)",
    photo: "/images/ankith-team-portrait-2.jpg",
    bio: "15+ years in Media, Web, Graphic & UI/UX Design, Data Analytics, and Passionate DJ & Producer. The creative backbone of Flashlab Creative.",
    socials: [
      { icon: "ri-instagram-fill", href: "https://www.instagram.com/ankith.kedar?igsh=MW8zdXMxdGg2bTN5aw==" },
      { icon: "ri-linkedin-fill", href: "https://www.linkedin.com/in/ankithkedar" },
      { icon: "ri-twitter-x-fill", href: "https://x.com/ankithkedar" },
    ],
  },
  {
    name: "Anuraj Kedar",
    role: "Co-Founder & Strategy Lead",
    initials: "AK",
    color: "orange",
    gradient: "linear-gradient(160deg,#431407,#7c2d12,#f97316)",
    photo: "/images/anuraj-team-portrait.jpg",
    bio: "The strategic force at Flashlab Creative. Expert in brand positioning, client relations, and scaling businesses through creative digital strategies.",
    socials: [
      { icon: "ri-instagram-fill", href: "https://www.instagram.com/anurajkedar" },
      { icon: "ri-linkedin-fill", href: "https://www.linkedin.com/in/anurajkedar" },
      { icon: "ri-twitter-x-fill", href: "https://x.com/AnurajKedar" },
    ],
  },
];

const TEAM_GROUPS = [
  {
    label: "Core Team",
    gridClassName: "creative-grid core-team-grid",
    gridDelay: ".08s",
    members: [
      {
        name: "Sanica",
        role: "Business Development & HR",
        initials: "SA",
        color: "teal",
        gradient: "linear-gradient(160deg,#042f2e,#0d9488)",
        photo: "/images/team/Sanica.jpg",
        bio: "Drives business growth and manages human resources, ensuring a thriving and productive team environment at Flashlab Creative.",
      },
      {
        name: "Sweta",
        role: "Social Media Strategist",
        initials: "SW",
        color: "pink",
        gradient: "linear-gradient(160deg,#500724,#ec4899)",
        photo: "/images/team/Sweta.jpg",
        bio: "Leads Flashlab Creative's social presence with sharp content strategy, community building, and scroll-stopping campaigns across all platforms.",
      },
      {
        name: "Noah",
        role: "Head Graphic Designer",
        initials: "NO",
        color: "orange",
        gradient: "linear-gradient(160deg,#431407,#f97316)",
        photo: "/images/team/Noah1.jpg",
        bio: "A detail-driven designer leading FlashLab's visual communication across branding, digital content, and creative campaigns.",
      },
      {
        name: "Aman",
        role: "Director Of Photography (DOP)",
        initials: "AM",
        color: "green",
        gradient: "linear-gradient(160deg,#07431f,rgb(36, 100, 48))",
        photo: "/images/team/Aman1.jpg",
        bio: "A visionary DOP capturing the essence of stories through the lens, creating visually stunning narratives for Flashlab Creative.",
      },
      {
        name: "Alwin",
        role: "Content Head, Photography and Videography",
        initials: "AL",
        color: "Dark Blue",
        gradient: "linear-gradient(160deg,#080b49,#456298)",
        photo: "/images/team/Alwin.jpg",
        bio: "Leads the content creation team, overseeing photography and videography projects to ensure high-quality visual storytelling.",
      },
      {
        name: "Arya",
        role: "Social Media Manager",
        initials: "AR",
        color: "purple",
        gradient: "linear-gradient(160deg,#2e1065,#7c3aed)",
        photo: "/images/team/Aarya.jpg",
        bio: "Develops compelling social media content designed to increase engagement, reach, and overall brand awareness.",
      },
      {
        name: "Govind",
        role: "Head UI/UX Developer",
        initials: "GO",
        color: "gold",
        gradient: "linear-gradient(160deg,#451a03,#d97706)",
        photo: "/images/team/Govind.jpg",
        bio: "Head of UI/UX Development at Flashlab Creative, passionate about creating intuitive and engaging digital experiences.",
      },
      {
        name: "Jishnu",
        role: "Head Video Editor",
        initials: "JI",
        color: "teal",
        gradient: "linear-gradient(160deg,#042f2e,#0d9488)",
        photo: "/images/team/Jishnu.jpg",
        bio: "A passionate video editor bringing campaigns to life with cinematic edits and engaging visual experiences.",
      },
    ],
  },
  {
    label: "Social Media Executives",
    gridClassName: "creative-grid graphic-designers-grid",
    gridDelay: ".1s",
    members: [
      {
        name: "Herlyn",
        role: "Social Media Executive",
        initials: "HE",
        color: "red",
        gradient: "linear-gradient(160deg,#450a0a,#dc2626)",
        photo: "/images/team/Herly.jpg",
        bio: "Drives brand visibility with creative storytelling, consistent content, and effective social media management.",
      },
      {
        name: "Amina",
        role: "Social Media Executive",
        initials: "AM",
        color: "pink",
        gradient: "linear-gradient(160deg,#500724,#db2777)",
        photo: "/images/team/Innah(cropped).jpg",
        bio: "Focused on creating impactful content, driving audience engagement, and turning creative ideas into meaningful social media experiences.",
      },
      {
        name: "Alvina",
        role: "Social Media & Communications Executive",
        initials: "TA",
        color: "emerald",
        gradient: "linear-gradient(160deg,#052e16,#16a34a)",
        photo: "/images/team/Alvinaa.jpg",
        bio: "Manages social media and communications, ensuring consistent messaging and engagement across all platforms.",
      },
      {
        name: "Nerissa",
        role: "Social Media & Communications Executive",
        initials: "TA",
        color: "green",
        gradient: "linear-gradient(160deg,#07431f,rgb(36, 100, 48))",
        photo: "/images/team/Nerissa.png",
        bio: "Social Media & Communications Executive at Flashlab Creative, creating engaging content, strengthening brand communication, and building meaningful connections across digital platforms.",
      },
    ],
  },
  {
    label: "Graphic Designers",
    gridClassName: "creative-grid graphic-designers-grid",
    gridDelay: ".1s",
    members: [
      {
        name: "Anand",
        role: "Jr. Graphic Designer",
        initials: "AN",
        color: "sky",
        gradient: "linear-gradient(160deg,#082f49,#0ea5e9)",
        photo: "/images/team/Anand.jpg",
        bio: "Crafting compelling visuals with an eye for detail and a passion for clean, purposeful design.",
      },
      {
        name: "Rajat",
        role: "Jr. Graphic Designer",
        initials: "RA",
        color: "amber",
        gradient: "linear-gradient(160deg,#451a03,#f59e0b)",
        photo: "/images/team/Rajat.jpg",
        bio: "Bringing energy and fresh perspectives to every design brief — from social creatives to print campaigns.",
      },
      {
        name: "Swanika",
        role: "Jr.Graphic Designer",
        hoverRole: "Jr. Graphic Designer",
        initials: "SK",
        color: "rose",
        gradient: "linear-gradient(160deg,#4c0519,#f43f5e)",
        photo: "/images/team/Swanika(cropped).jpg",
        bio: "A graphic designer blending creativity and strategy to produce impactful visuals across every project.",
      },
      {
        name: "Samiksha",
        role: "Jr. Graphic Designer",
        initials: "SA",
        color: "emerald",
        gradient: "linear-gradient(160deg,#022c22,#10b981)",
        photo: "/images/team/Samiksha.jpg",
        bio: "Creates visually engaging designs that keep brands fresh, consistent, and recognizable.",
      },
    ],
  },
  {
    label: "Video Editors",
    gridClassName: "creative-grid graphic-designers-grid",
    gridDelay: ".1s",
    members: [
      {
        name: "Nagesh",
        role: "Video Editor",
        initials: "NA",
        color: "orange",
        gradient: "linear-gradient(160deg,#431407,#f97316)",
        photo: "/images/team/Nagesh.jpg",
        bio: "A video editor focused on creating impactful visuals that connect audiences with brands through storytelling.",
      },
      {
        name: "Abhimanue",
        role: "Video Editor",
        initials: "AB",
        color: "indigo",
        gradient: "linear-gradient(160deg,#1e1b4b,#6366f1)",
        photo: "/images/team/Abhi.jpg",
        bio: "A visual creative transforming concepts into scroll-stopping videos through editing, motion, and storytelling techniques.",
      },
      {
        name: "Aaron Rodrigues",
        role: "Video Editor",
        initials: "AL",
        color: "sky",
        gradient: "linear-gradient(160deg,#082f49,#0ea5e9)",
        photo: "/images/team/Aaron_New.jpg",
        bio: "A post-production specialist refining footage into high-quality content that enhances brand communication and engagement.",
      },
      {
        name: "Sayanth",
        role: "Video Editor",
        initials: "SY",
        color: "rose",
        gradient: "linear-gradient(160deg,#4c0519,#f43f5e)",
        photo: "/images/team/sayanth.png",
        bio: "Video Editor at Flashlab Creative, transforming creative concepts into engaging visual stories through dynamic editing, thoughtful storytelling, and attention to detail.",
      },
    ],
  },
];

export default function Team() {
  // SCROLL REVEAL — same IntersectionObserver behavior as main.js
  useEffect(() => {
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
    document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  function renderCard(member) {
    return (
      <div className="pcard" data-color={member.color} key={member.name}>
        <div className="pcard-photo-placeholder" style={{ background: member.gradient }}>
          {member.initials}
        </div>

        <img
          className="pcard-photo"
          src={member.photo}
          alt={member.name}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />

        <div className="pcard-strip">
          <h3>{member.name}</h3>
          <p>{member.role}</p>
        </div>

        <div className="pcard-hover">
          <div className="pcard-hover-inner">
            <p className="phover-name">{member.name}</p>

            <p className="phover-role">{member.hoverRole || member.role}</p>

            <p className="phover-bio">{member.bio}</p>

            {member.socials && (
              <div className="phover-socials">
                {member.socials.map((social) => (
                  <a href={social.href} target="_blank" rel="noopener noreferrer" key={social.href}>
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="team-page">
      {/* PAGE-SPECIFIC OVERRIDES — preserved verbatim from team.html's inline <style> block */}
      <style>{`
/* =========================================================
   MOBILE / TABLET GENERAL COMPRESSION
   ========================================================= */

@media (max-width: 1024px) {

    /* Footer */
    .footer-grid {
        display: flex !important;
        flex-direction: column !important;
        gap: 8px !important;
        padding-top: 16px !important;
    }

    .hide-on-mobile {
        display: none !important;
    }

    .footer-brand {
        display: flex !important;
        flex-direction: column !important;
        gap: 12px !important;
        padding-bottom: 0 !important;
        margin-bottom: 0 !important;
    }

    .footer-brand p {
        margin: 0 !important;
    }

    .footer-list a {
        min-height: 24px !important;
        font-size: 0.75rem !important;
    }

    .footer-head {
        font-size: 0.8rem !important;
        margin-bottom: 6px !important;
    }


    /* Service Cards */
    .svc-card {
        height: 120px !important;
        min-height: 120px !important;
        border-radius: 8px !important;
    }

    .svc-card h3 {
        font-size: 0.95rem !important;
        margin-bottom: 2px !important;
    }

    .svc-content {
        padding: 12px !important;
    }


    /* Flip Cards */
    .flip-cards-grid {
        gap: 10px !important;
        padding: 0 4px !important;
    }

    .flip-card {
        height: auto !important;
        border-radius: 8px !important;
    }

    .flip-card-inner {
        border-radius: 8px !important;
    }

    .flip-face-img {
        height: 60px !important;
    }

    .flip-face-img .face-overlay {
        padding: 6px 10px !important;
    }

    .flip-face-img .face-num {
        font-size: 0.6rem !important;
        margin-bottom: 2px !important;
    }

    .flip-face-img .face-title {
        font-size: 0.95rem !important;
    }

    .flip-front-icon {
        font-size: 1.4rem !important;
        margin-bottom: 2px !important;
    }

    .flip-face-text {
        padding: 10px 10px 12px !important;
        border-radius: 0 0 8px 8px !important;
    }

    .flip-face-text p {
        font-size: 0.75rem !important;
        margin-bottom: 8px !important;
        line-height: 1.3 !important;
    }

    .flip-face-text .face-link {
        padding: 6px 10px !important;
        font-size: 0.75rem !important;
        min-height: 32px !important;
        margin: 0 !important;
    }


    /* Founder Cards */
    .founder-card {
        padding: 14px !important;
        gap: 12px !important;
        flex-direction: column !important;
        border-radius: 8px !important;
    }

    .founder-photo {
        height: auto !important;
        aspect-ratio: 1 / 1 !important;
        border-radius: 6px !important;
    }

    .founder-card h4 {
        font-size: 1.1rem !important;
        margin-bottom: 2px !important;
    }

    .founder-card p {
        font-size: 0.8rem !important;
        margin-bottom: 4px !important;
        line-height: 1.4 !important;
    }

    .founder-socials {
        display: flex !important;
        flex-wrap: wrap !important;
        gap: 10px !important;
        justify-content: center !important;
        margin-top: 8px !important;
    }

    .founder-socials a {
        width: 36px !important;
        height: 36px !important;
        min-height: 36px !important;
        font-size: 1rem !important;
    }


    /* Founder Quotes */
    .founder-quote {
        padding: 12px !important;
        flex: 0 0 94% !important;
        border-radius: 8px !important;
    }

    .founder-quote blockquote {
        font-size: 0.75rem !important;
        line-height: 1.35 !important;
    }

    .fq-author {
        padding-top: 8px !important;
        gap: 8px !important;
    }

    .fq-avatar {
        width: 32px !important;
        height: 32px !important;
    }

    .fq-author strong {
        font-size: 0.8rem !important;
    }

    .fq-author span {
        font-size: 0.65rem !important;
    }


    /* General Spacing */
    section:not([class*="-hero"]):not(.hero) {
        padding: 30px 0 !important;
    }

    .sec-heading {
        font-size: clamp(2rem, 8vw, 2.5rem) !important;
        margin-bottom: 12px !important;
        line-height: 1.1 !important;
    }

    .sec-sub {
        font-size: 0.85rem !important;
        margin-bottom: 20px !important;
    }


    /* Clients Section */
    .clients-section {
        padding-top: 40px !important;
        padding-bottom: 40px !important;
    }

    .cl-item {
        width: 140px !important;
        height: 90px !important;
    }

    .cl-item img {
        max-height: 60px !important;
        max-width: 120px !important;
        opacity: 1 !important;
    }


    /* Testimonials */
    .testi-card {
        padding: 14px 12px !important;
        border-radius: 10px !important;
        min-height: auto !important;
    }

    .testi-stars {
        font-size: 0.8rem !important;
        margin-bottom: 6px !important;
    }

    .testi-card p {
        font-size: 0.75rem !important;
        line-height: 1.35 !important;
        margin-bottom: 12px !important;
    }

    .testi-author {
        margin-top: 0 !important;
        padding-top: 10px !important;
        gap: 10px !important;
    }

    .testi-initial {
        width: 32px !important;
        height: 32px !important;
        font-size: 0.9rem !important;
    }

    .testi-name {
        font-size: 0.85rem !important;
    }

    .testi-role {
        font-size: 0.65rem !important;
    }


    /* About Section */
    .sec-body {
        font-size: 0.82rem !important;
        line-height: 1.5 !important;
        margin-bottom: 14px !important;
    }

    .about-list {
        gap: 8px !important;
        margin: 12px 0 16px !important;
    }

    .about-list li {
        font-size: 0.8rem !important;
        gap: 8px !important;
    }
}


/* =========================================================
   TEAM SECTION CONTAINER
   ========================================================= */

.team-section .wrap {
    width: min(100% - 40px, 1200px);
    margin-inline: auto;
}


/* =========================================================
   ALL TEAM MEMBER GRIDS
   ========================================================= */

/*
   IMPORTANT:
   Every team category uses exactly the same 4-column grid
   on desktop.
*/

.core-team-grid,
.sme-grid,
.gd-grid {
    display: grid !important;
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    gap: 18px !important;
    align-items: start !important;
}


/*
   Every card gets exactly the same available width.
*/

.core-team-grid .pcard,
.sme-grid .pcard,
.gd-grid .pcard {
    width: 100% !important;
    min-width: 0 !important;
    max-width: none !important;
    margin: 0 !important;
}


/* =========================================================
   CARD IMAGE SIZE
   ========================================================= */

/*
   This makes the actual team images the same proportion
   even if the original images have different dimensions.
*/

.core-team-grid .pcard-photo,
.sme-grid .pcard-photo,
.gd-grid .pcard-photo {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
}


/* =========================================================
   TABLET
   ========================================================= */

@media (max-width: 1024px) {

    .team-section .wrap {
        width: calc(100% - 30px) !important;
        margin-inline: auto !important;
    }

    .core-team-grid,
    .sme-grid,
    .gd-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 12px !important;
    }

    /*
       IMPORTANT:
       Do NOT force the third card into column 2.
       This allows Alvina and Aaron to start from the LEFT.
    */

    .sme-grid .pcard:nth-child(3) {
        grid-column: auto !important;
    }

}


/* =========================================================
   MOBILE
   ========================================================= */

@media (max-width: 600px) {

    .team-section .wrap {
        width: calc(100% - 24px) !important;
        margin-inline: auto !important;
    }

    .core-team-grid,
    .sme-grid,
    .gd-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 10px !important;
        align-items: start !important;
    }


    /*
       IMPORTANT:
       Alvina = 3rd card
       Aaron = 3rd card

       They will naturally go to the LEFT
       on the second row.
    */

    .sme-grid .pcard:nth-child(3) {
        grid-column: auto !important;
    }


    /*
       Make sure no old positioning rules can
       move the cards to the right.
    */

    .sme-grid .pcard,
    .gd-grid .pcard,
    .core-team-grid .pcard {
        grid-column: auto !important;
        grid-row: auto !important;
        justify-self: stretch !important;
    }
}


/* =========================================================
   EXTRA SMALL MOBILE
   ========================================================= */

@media (max-width: 400px) {

    .team-section .wrap {
        width: calc(100% - 20px) !important;
    }

    .core-team-grid,
    .sme-grid,
    .gd-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 8px !important;
    }
}

/* =========================================================
   CORE TEAM — DESKTOP VISIBILITY FIX
   ========================================================= */

/* Desktop */
@media (min-width: 1025px) {

    .core-team-grid {
        display: grid !important;
        grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
        gap: 18px !important;

        width: 100% !important;
        max-width: 100% !important;

        visibility: visible !important;
        opacity: 1 !important;
        height: auto !important;
        min-height: 0 !important;

        position: relative !important;
        overflow: visible !important;
    }

    .core-team-grid .pcard {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;

        width: 100% !important;
        min-width: 0 !important;
        max-width: none !important;

        position: relative !important;
    }

    .core-team-grid .pcard-photo,
    .core-team-grid .pcard-photo-placeholder {
        display: block !important;
        visibility: visible !important;
    }
}


/* =========================================================
   CORE TEAM — TABLET
   ========================================================= */

@media (max-width: 1024px) {

    .core-team-grid {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 12px !important;

        width: 100% !important;
        visibility: visible !important;
        opacity: 1 !important;
        height: auto !important;
    }

    .core-team-grid .pcard {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        width: 100% !important;
    }
}


/* =========================================================
   CORE TEAM — MOBILE
   ========================================================= */

@media (max-width: 600px) {

    .core-team-grid {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 10px !important;

        width: 100% !important;
        visibility: visible !important;
        opacity: 1 !important;
        height: auto !important;
    }

    .core-team-grid .pcard {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;

        width: 100% !important;
        min-width: 0 !important;

        grid-column: auto !important;
        grid-row: auto !important;
    }
}
`}</style>

      {/* =========================================================
           HERO
           ========================================================= */}

      <section className="team-hero">
        <img className="team-hero-video" src="/images/team/Website-Home Page (group pic).jpg.jpeg" />

        <div className="team-hero-overlay"></div>

        <div className="team-hero-inner wrap">
          <div className="hero-left reveal">
            <h1>
              The Minds Behind The <em>Magic.</em>
            </h1>

            <p>
              At the heart of Flashlab Creative is a close-knit team of creatives, strategists, and storytellers
              dedicated to bringing bold ideas to life. Rooted in Margao, reaching everywhere.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
           TEAM SECTION
           ========================================================= */}

      <section className="team-section">
        <div className="wrap">

          {/* LEADERSHIP */}

          <div className="section-divider reveal">
            <div className="dot"></div>
            <h3>Leadership And Founders</h3>
            <div className="dot"></div>
          </div>

          <div className="founders-grid reveal" style={{ "--delay": ".05s" }}>
            {FOUNDERS.map(renderCard)}
          </div>

          {/* CREATIVE TEAM */}

          <div className="section-divider reveal" style={{ "--delay": ".05s" }}>
            <div className="dot"></div>
            <h3>Creative Team</h3>
            <div className="dot"></div>
          </div>

          {TEAM_GROUPS.map((group) => (
            <Fragment key={group.label}>
              <div className="section-divider divider-left reveal" style={{ "--delay": ".05s" }}>
                <div className="dot"></div>
                <h3>{group.label}</h3>
              </div>

              <div className={`${group.gridClassName} reveal`} style={{ "--delay": group.gridDelay }}>
                {group.members.map(renderCard)}
              </div>
            </Fragment>
          ))}

        </div>
      </section>

      {/* =========================================================
           JOIN CTA
           ========================================================= */}

      <div className="join-cta">
        <h2>
          Want to create <em>magic with us?</em>
        </h2>

        <p>We're always looking for bold, creative, passionate people. If that sounds like you let's talk.</p>

        <div className="join-btns">
          <Link to="/connect" className="btn-primary">
            Get In Touch <i className="ri-arrow-right-line"></i>
          </Link>

          <a href="about.html" className="btn-ghost">
            Our Story <i className="ri-information-line"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
