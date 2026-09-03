import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./CareerHome.css";

/* ============================================================
   STATIC DATA
   ============================================================ */

const RESUME_MAX_SIZE = 5 * 1024 * 1024;

const LIFE_CELLS = [
  { src: "/images/candid.jpg", alt: "Team candid photos", label: "Team Candid Photos" },
  { src: "/images/diwali.jpg", alt: "Diwali celebration at the studio", label: "Diwali Confab" },
  { src: "/images/christmas.jpg", alt: "Christmas party", label: "Christmas Party" },
  { src: "/images/birthday.jpg", alt: "Team birthday celebration", label: "Birthday Celebrations" },
  { src: "/images/additional11.jpg", alt: "Inside the Flashlab Creative studio", label: "Studio Life" },
  { src: "/images/psbts.jpg", alt: "Behind the scenes on a parachute shoot", label: "Parachute Shoot BTS" },
];

const PERKS = [
  { icon: "ri-building-4-line", title: "Live Projects", desc: "Work on real campaigns and client briefs from your very first day", delay: ".1s" },
  { icon: "ri-team-line", title: "Mentorship", desc: "Guidance from Goa's best senior creatives who invest in your long-term growth.", delay: ".15s" },
  { icon: "ri-rocket-line", title: "Fast-Track Growth", desc: "Top performers are recognised quickly with promotions, bonuses, and expanded roles.", delay: ".2s" },
  { icon: "ri-medal-line", title: "Certification", desc: "Certificate + Letter of Recommendation on course/internship completion.", delay: ".25s" },
  { icon: "ri-palette-line", title: "Creative Freedom", desc: "Your ideas are heard. We celebrate initiative and out-of-the-box thinking always.", delay: ".3s" },
  { icon: "ri-award-line", title: "Competitive Pay", desc: "Salaries structured around skillset, creativity, mindset, and experience.", delay: ".35s" },
  { icon: "ri-calendar-event-line", title: "Team Events", desc: "Regular outings, celebrations, workshops, and team bonding activities throughout the year.", delay: ".4s" },
  { icon: "ri-heart-3-line", title: "Inclusive Culture", desc: "A diverse, welcoming workplace where every voice matters and every talent is valued.", delay: ".45s" },
];

const MARQUEE_ITEMS = [
  "GRAPHIC DESIGN", "SOCIAL MEDIA", "ANIMATION", "PHOTOGRAPHY", "WEB DEVELOPMENT",
  "SEO & GROWTH", "BRAND STRATEGY", "VIDEO PRODUCTION", "DIGITAL MARKETING", "APP DEVELOPMENT",
];

const FAQS = [
  {
    q: "How do I apply for a position?",
    a: `Select the role you're interested in from the "View Available Positions" section above, click "Apply Now", fill out the form, and submit. Our team will personally review your application and respond within 5 working days.`,
  },
  {
    q: "Do I need prior experience to apply?",
    a: "Not necessarily. For our internship programme, we prioritise attitude, enthusiasm, and willingness to learn over formal experience. For senior roles, relevant experience and a portfolio are expected but we always evaluate candidates holistically.",
  },
  {
    q: "How long does the hiring process take?",
    a: "We review applications within 5 working days. If shortlisted, you'll be invited for an interview or a short task assessment. The full process from application to offer typically takes 1–2 weeks.",
  },
  {
    q: "Is the internship paid?",
    a: "Internship stipends are based on the department, your skill level, and the scope of work. All details will be discussed during your interview. Top interns are regularly offered full-time positions.",
  },
  {
    q: "Can I apply for multiple roles?",
    a: `Yes, but we recommend applying for the role that best matches your primary skills. If you're versatile and feel you fit multiple departments, mention that in your "Why do you want to join?" section and we'll take note.`,
  },
  {
    q: "Where is the office located?",
    a: "Our studio is located at G26 Vikrant Complex, Margao, Goa — 403601. All roles are primarily in-person at our Margao studio. We are Mon–Sat: 9am–6pm IST.",
  },
  {
    q: "Do you offer a certificate for internships?",
    a: "Yes! Every intern who successfully completes their programme receives an official Flashlab Creative Certificate of Completion and a Letter of Recommendation from our director great for your portfolio and next interview.",
  },
];

const INTERN_TESTIMONIALS = [
  {
    id: "testi-rey",
    stars: 5,
    initial: "R",
    name: "Rey D’cruz",
    role: "Intern",
    paragraphs: [
      "I’ve had a really good experience working with Flashlab Creative. The environment is supportive and the team is very creative and professional. It’s a great place to learn and grow.",
    ],
  },
  {
    id: "testi-brendan",
    stars: 5,
    initial: "B",
    name: "Brendan Colaco",
    role: "Intern",
    paragraphs: [
      "I would highly recommend Flash Lab Creative to all students and working professionals who want to make their career in the field of social media and creative work like video editing and graphic design.",
      "I worked there for 2 months as an intern and the working environment was very chill. You get to learn from social media managers and founders themselves. The video editors and designers are also always willing to help you learn new things.",
      "My overall experience was really great because I got to learn new things that you hardly get if you join as an intern in big corporates. People there were also really friendly. I never thought I would miss my days working at Flash Lab Creative.",
    ],
  },
];

const FULLTIME_TESTIMONIALS = [
  {
    id: "testi-shristhi",
    stars: 5,
    initial: "S",
    name: "Shristhi Poi Anglo",
    role: "Visual & UI Designer",
    paragraphs: [
      "I worked at Flashlab Creative as a Visual & UI Designer for one year, and it was an incredible learning experience in a highly collaborative and fun environment.",
      "I'm thankful for the insightful guidance from my seniors and Anuraj Sir throughout the design process. I learned to manage projects from understanding client requirements to delivering final designs.",
      "I also gained experience designing for diverse clients, ranging from F&B to automotive services and learned how to adapt to new technologies while understanding client needs.",
      "Grateful for such an amazing first job experience!",
    ],
  },
  {
    id: "testi-meliston",
    stars: 5,
    initial: "M",
    name: "Meliston Pinto",
    role: "Former Team Member",
    paragraphs: [
      "I had an incredible experience. The environment was always professional. A big shoutout to Anuraj for being the most down-to-earth person I’ve worked with.",
    ],
  },
  {
    id: "testi-arya",
    stars: 5,
    initial: "A",
    name: "Arya Lotlikar",
    role: "Former Team Member",
    paragraphs: [
      "It is always a great opportunity to work here with Anuraj, whose guidance and leadership make a real difference. The learning exposure, creative freedom, and positive atmosphere make this a wonderful place to grow both personally and professionally.",
    ],
  },
  {
    id: "testi-permeet",
    stars: 5,
    initial: "P",
    name: "Permeet Bhatia",
    role: "Videographer",
    paragraphs: [
      "One of the best agencies in South Goa, I was working as a videographer for over a year. The working atmosphere was too good and all the seniors were so understanding. I learned a lot about how to give the best work to the client.",
      "Thank you Anuraj, the most humble senior (boss) I ever met. They also gave me a place to stay and provided F&B during shoots, which makes everything better.",
      "Again, thank you so much for everything. If you are considering an agency, you can go for this without any hesitation.",
    ],
  },
];

/* Shared tail — identical across every position application form:
   "Show Us Who You Are" through the submit button. */
function buildTailBlocks(slug) {
  return [
    { type: "section", label: "Show Us Who You Are" },
    {
      type: "row",
      fields: [
        { name: "instagram", label: "Instagram Handle", type: "text", placeholder: "@yourhandle" },
        { name: "linkedin", label: "LinkedIn Profile", type: "url", placeholder: "https://linkedin.com/in/yourprofile" },
      ],
    },
    { type: "full", field: { name: "portfolio", label: "Portfolio Link", type: "url", placeholder: "https://yourportfolio.com or Google Drive link" } },
    { type: "full", field: { name: "why", label: "Why Do You Want To Join Flashlab Creative?", required: true, type: "textarea", placeholder: "Tell us what excites you about working with Flashlab Creative..." } },
    { type: "row", fields: [{ name: "heard", label: "Where Did You Hear About Us?", required: true, type: "text", placeholder: "Instagram, Google, Friend..." }] },
    { type: "section", label: "Upload Resume" },
    { type: "resume", slug },
    { type: "submit" },
  ];
}

const POSITIONS = [
  {
    id: "intern",
    slug: "intern",
    type: "internship",
    menuIcon: "ri-user-add-line",
    menuLabel: "Intern",
    eyebrow: "Internship Programme",
    title: "Intern",
    requirementsTitle: "Eligibility & Requirements",
    tags: [
      { icon: "ri-map-pin-line", label: "Margao, Goa" },
      { icon: "ri-map-pin-line", label: "Curtorim, Goa" },
      { icon: "ri-map-pin-line", label: "São Jose de Areal, Goa" },
      { icon: "ri-time-line", label: "Full-time" },
      { icon: "ri-time-line", label: "Part-time" },
      { icon: null, label: "Training" },
      { icon: "ri-briefcase-line", label: "Fresher / Entry Level" },
      { icon: "ri-money-dollar-circle-line", label: "Paid Stipend" },
      { icon: "ri-calendar-line", label: "Immediate Start" },
      { icon: "ri-focus-3-line", label: "In-Office (Margao)" },
    ],
    overview: [
      "Flashlab Creative is looking for enthusiastic, creative individuals who are eager to learn and grow in a real agency environment. As an intern, you’ll work closely with our senior team across live client projects in areas like social media marketing, graphic design, motion graphics/animation, video editing, web development, app development, and SEO. This isn’t practice work - you’ll be part of actual campaigns for real clients, gaining hands-on experience from day one. This is a 3-month internship program designed to help you build a strong, industry-ready portfolio while learning how a fast-paced creative agency operates. You’ll get mentorship, exposure to real workflows, and the chance to understand how ideas move from concept to execution. We’re a supportive team that values learning, creativity, and growth - and for the right candidates, this can also be a fast-track into a full-time role.",
    ],
    skills: null,
    responsibilities: [
      { icon: "ri-brush-line", title: "Graphic Design", text: "Assist in creating visuals for social media, branding, print, and digital campaigns." },
      { icon: "ri-video-line", title: "Video & Animation", text: "Support the production team with editing, motion graphics, and content creation." },
      { icon: "ri-code-s-slash-line", title: "Web & Development", text: "Contribute to web projects, landing pages, and app builds under senior supervision." },
      { icon: "ri-instagram-line", title: "Social Media", text: "Help manage client social accounts, plan content calendars, and write captions." },
      { icon: "ri-search-line", title: "SEO Support", text: "Learn and assist in keyword research, on-page optimisation, and reporting tasks." },
      { icon: "ri-camera-line", title: "Photography / Production", text: "Join shoots, learn the production process, and assist with behind-the-scenes tasks." },
      { icon: "ri-lightbulb-line", title: "Brainstorming", text: "Participate in creative ideation meetings and share fresh design or marketing ideas." },
      { icon: "ri-folder-open-line", title: "Asset Management", text: "Organise project files, design assets, and templates for clean studio workflows." },
    ],
    eligibility: [
      { icon: "ri-check-line", text: "Willing to learn 100% attitude matters more than qualifications" },
      { icon: "ri-check-line", text: "Enthusiastic, dedicated, and creative with a long-term mindset" },
      { icon: "ri-check-line", text: "Basic knowledge of any creative software (Photoshop, Illustrator, Canva, etc.) is a plus" },
      { icon: "ri-check-line", text: "Portfolio or any personal project work is appreciated but not mandatory" },
      { icon: "ri-check-line", text: "Good time management skills to balance multiple tasks effectively" },
      { icon: "ri-check-line", text: "Eager learner who welcomes constructive feedback and growth opportunities" },
      { icon: "ri-information-line", text: "Stipend / Compensation based on skillset, department, and performance" },
      { icon: "ri-medal-line", text: "Certificate + Letter of Recommendation on successful completion" },
    ],
    form: {
      position: "Intern",
      title: "Internship Application",
      subBefore: "Fill in your details. We'll review personally and respond within 5 working days. Fields marked ",
      subAfter: " are required.",
      blocks: [
        { type: "section", label: "PERSONAL DETAILS" },
        { type: "row", fields: [
          { name: "fname", label: "First Name", required: true, type: "text", placeholder: "First name" },
          { name: "lname", label: "Last Name", required: true, type: "text", placeholder: "Last name" },
        ]},
        { type: "row", fields: [
          { name: "email", label: "Email", required: true, type: "email", placeholder: "you@email.com" },
          { name: "phone", label: "Phone", required: true, type: "tel", placeholder: "+91 XXXXX XXXXX" },
        ]},
        { type: "section", label: "Where Do You Study?" },
        { type: "row", fields: [
          { name: "college", label: "College / University", required: true, type: "text", placeholder: "Your college or university" },
          { name: "course", label: "Course + Specialization", required: true, type: "text", placeholder: "BBA Marketing, BCA, Mass Media..." },
        ]},
        { type: "row", fields: [
          { name: "graduation", label: "Year of Graduation", required: true, type: "select", defaultOption: "Select Year", options: ["2025", "2026", "2027", "2028", "2029", "2030"] },
        ]},
        { type: "section", label: "What Do You Want To Do Here?" },
        { type: "full", field: { name: "interest", label: "Pick everything you'd genuinely be good at", required: true, type: "select", defaultOption: "Choose Area", options: [
          "Graphic Design", "Video Editing", "Animation", "Photography", "Videography", "Social Media Management",
          "Content Writing", "SEO", "Web Development", "App Development", "Branding", "Marketing",
          "Production Assistance", "Client Servicing", "General / Open",
        ]}},
        { type: "section", label: "When And How Long?" },
        { type: "row", fields: [
          { name: "start", label: "When Can You Start?", required: true, type: "text", placeholder: "Immediately / Next Month..." },
          { name: "duration", label: "How Long Can You Commit?", required: true, type: "select", defaultOption: "Select Duration", options: ["3 Months", "6 Months", "Flexible / Open Ended"] },
        ]},
        { type: "row", fields: [
          { name: "fulltime", label: "Open To Full-Time Conversion If It Works Out?", required: true, type: "select", defaultOption: "Choose Option", options: ["Yes", "No", "Maybe"] },
        ]},
        ...buildTailBlocks("intern"),
      ],
    },
  },
  {
    id: "graphic-designer",
    slug: "graphic",
    type: "fulltime",
    menuIcon: "ri-brush-line",
    menuLabel: "Graphic Designer",
    eyebrow: "Full-Time Role",
    title: "Graphic Designer",
    requirementsTitle: "Requirements",
    tags: [
      { icon: "ri-map-pin-line", label: "Margao, Goa" },
      { icon: "ri-map-pin-line", label: "Curtorim, Goa" },
      { icon: "ri-map-pin-line", label: "São Jose de Areal, Goa" },
      { break: true },
      { icon: "ri-time-line", label: "Full-time" },
      { icon: "ri-time-line", label: "Part-time" },
      { icon: "ri-briefcase-line", label: "1–3 Years Experience" },
      { icon: "ri-money-dollar-circle-line", label: "Competitive Salary" },
      { icon: "ri-calendar-line", label: "Immediate Start" },
      { break: true },
    ],
    overview: [
      "We’re looking for talented Graphic Designers to create bold, on-brand visuals for print, digital, outdoor advertising, and brand identity for some of Goa’s top brands. You’ll work closely with our creative directors and clients to translate briefs into stunning deliverables. If design is your language and impact is your goal, this is your seat.",
      "At Flashlab Creative, you’ll be involved in designing social media creatives, campaign visuals, brand collaterals, event promotions, packaging, outdoor ads, and more. You’ll get to work with exciting clients across hospitality, lifestyle, food, retail, events, and local businesses that are growing fast. We’re looking for passionate, detail-oriented creatives who can bring fresh ideas, strong visual sense, and clean execution to the table. If you have an eye for design, love building brands visually, and want your work to be seen, shared, and remembered, we’d love to have you on our team.",
    ],
    skills: { label: "Skills/ Tools: ", text: "Adobe Photoshop, Adobe Illustrator, and Canva," },
    responsibilities: [
      { icon: "ri-layout-line", title: "Brand Identity", text: "Design logos, brand guidelines, and visual systems for new and existing clients." },
      { icon: "ri-image-2-line", title: "Print & Outdoor", text: "Create hoardings, banners, brochures, flyers, and large-format print collateral." },
      { icon: "ri-smartphone-line", title: "Digital Creatives", text: "Design social media posts, ad creatives, emailers, and digital marketing assets." },
      { icon: "ri-team-line", title: "Client Collaboration", text: "Attend client briefs and translate requirements into compelling visual concepts." },
      { icon: "ri-palette-line", title: "Color & Typography", text: "Maintain deep visual harmony across projects using typography and color systems." },
      { icon: "ri-chat-1-line", title: "Creative Pitching", text: "Communicate design decisions clearly to internal teams and clients during presentations." },
    ],
    eligibility: [
      { icon: "ri-check-line", text: "Proficiency in Adobe Photoshop, Illustrator, and InDesign" },
      { icon: "ri-check-line", text: "1–3 years of professional graphic design experience preferred" },
      { icon: "ri-check-line", text: "Strong portfolio demonstrating range across print and digital" },
      { icon: "ri-check-line", text: "Ability to handle multiple projects and meet deadlines" },
      { icon: "ri-check-line", text: "Familiarity with Figma, Sketch, or Adobe XD is a plus" },
      { icon: "ri-check-line", text: "Experience in basic video editing or motion graphics is an advantage" },
      { icon: "ri-information-line", text: "Salary based on skillset, creativity, mindset, and experience" },
    ],
    form: {
      position: "Graphic Designer",
      title: "Graphic Designer Application",
      subBefore: "Fields marked ",
      subAfter: " are required. We'll respond within 5 working days.",
      blocks: [
        { type: "section", label: "PERSONAL DETAILS" },
        { type: "row", fields: [
          { name: "fname", label: "First Name", required: true, type: "text", placeholder: "First name" },
          { name: "lname", label: "Last Name", required: true, type: "text", placeholder: "Last name" },
        ]},
        { type: "row", fields: [
          { name: "email", label: "Email", required: true, type: "email", placeholder: "you@email.com" },
          { name: "phone", label: "Phone", required: true, type: "tel", placeholder: "+91 XXXXX XXXXX" },
        ]},
        { type: "row", fields: [
          { name: "city", label: "City", required: true, type: "text", placeholder: "Your city" },
          { name: "exp", label: "Years of Experience", required: true, type: "select", defaultOption: "Select", options: ["Fresher", "Less than 1 year", "1–2 years", "2–4 years", "4+ years"] },
        ]},
        { type: "full", field: { name: "prev", label: "Previous Job Title", type: "text", placeholder: "e.g. Junior Designer (leave blank if fresher)" } },
        { type: "section", label: "AVAILABILITY" },
        { type: "row", fields: [{ name: "start", label: "When Can You Start?", required: true, type: "text", placeholder: "Immediately / Next Month..." }] },
        ...buildTailBlocks("graphic"),
      ],
    },
  },
  {
    id: "animation-designer",
    slug: "animation",
    type: "fulltime",
    menuIcon: "ri-video-line",
    menuLabel: "Animation Designer",
    eyebrow: "Full-Time Role",
    title: "Animation Designer",
    requirementsTitle: "Requirements",
    tags: [
      { icon: "ri-map-pin-line", label: "Margao, Goa" },
      { icon: "ri-map-pin-line", label: "Curtorim, Goa" },
      { icon: "ri-map-pin-line", label: "São Jose de Areal, Goa" },
      { icon: "ri-time-line", label: "Full-time" },
      { icon: "ri-time-line", label: "Part-time" },
      { icon: "ri-briefcase-line", label: "1–3 Years Experience" },
      { icon: "ri-money-dollar-circle-line", label: "Competitive Salary" },
      { icon: "ri-calendar-line", label: "Immediate Start" },
    ],
    overview: [
      "Love bringing ideas to life through motion? As our Animation Designer, you'll create eye-catching animations, motion graphics, reels, and digital content that make people stop scrolling. Whether it's a brand launch, an ad campaign, or social media content, you'll turn concepts into visuals that feel fresh, engaging, and full of personality.",
      "If you enjoy experimenting with creative ideas, have a knack for storytelling through motion, and know how to make every second count, you'll fit right in. We're looking for someone who's creative, detail-oriented, and excited to create work that people genuinely enjoy watching.",
    ],
    skills: { label: "Technologies & Tools", text: "Adobe After Effects, Adobe Illustrator, Adobe Photoshop, Adobe Premiere Pro, Blender" },
    responsibilities: [
      { icon: "ri-magic-line", title: "Motion Graphics", text: "Create motion graphics for reels, ads, presentations, and brand films." },
      { icon: "ri-film-line", title: "2D / 3D Animation", text: "Develop character animations, product reveals, and explainer videos." },
      { icon: "ri-tv-line", title: "Social Content", text: "Design animated stories, reels, and short-form content for client accounts." },
      { icon: "ri-edit-line", title: "Video Editing", text: "Edit raw footage with motion graphics overlays for polished final delivery." },
      { icon: "ri-music-2-line", title: "Audio Integration", text: "Sync motion visuals with sound effects, voiceovers, and music tracks." },
      { icon: "ri-mind-map-line", title: "Storyboarding", text: "Translate scripts into detailed style frames, animatics, and design layouts." },
    ],
    eligibility: [
      { icon: "ri-check-line", text: "Proficiency in Adobe After Effects and Premiere Pro" },
      { icon: "ri-check-line", text: "Knowledge of Cinema 4D or Blender is a strong advantage" },
      { icon: "ri-check-line", text: "Portfolio with motion work reels, ads, or brand animations" },
      { icon: "ri-check-line", text: "1–3 years of experience in animation or motion graphics" },
      { icon: "ri-check-line", text: "Familiarity with Adobe Illustrator and Photoshop for importing assets" },
      { icon: "ri-check-line", text: "Strong sense of layout, visual pacing, timing, and storytelling" },
      { icon: "ri-information-line", text: "Salary based on skillset, creativity, and experience" },
    ],
    form: {
      position: "Animation Designer",
      title: "Animation Designer Application",
      subBefore: "Fields marked ",
      subAfter: " are required.",
      blocks: [
        { type: "section", label: "PERSONAL DETAILS" },
        { type: "row", fields: [
          { name: "fname", label: "First Name", required: true, type: "text", placeholder: "First name" },
          { name: "lname", label: "Last Name", required: true, type: "text", placeholder: "Last name" },
        ]},
        { type: "row", fields: [
          { name: "email", label: "Email", required: true, type: "email", placeholder: "you@email.com" },
          { name: "phone", label: "Phone", required: true, type: "tel", placeholder: "+91 XXXXX XXXXX" },
        ]},
        { type: "row", fields: [
          { name: "city", label: "City", required: true, type: "text", placeholder: "Your city" },
          { name: "software", label: "Software Expertise", required: true, type: "select", defaultOption: "Select Primary Tool", options: ["Adobe After Effects", "Cinema 4D", "Blender", "Adobe Premiere Pro", "Other"] },
        ]},
        { type: "full", field: { name: "prev", label: "Previous Job Title", type: "text", placeholder: "e.g. Junior Designer (leave blank if fresher)" } },
        { type: "section", label: "AVAILABILITY" },
        { type: "row", fields: [{ name: "start", label: "When Can You Start?", required: true, type: "text", placeholder: "Immediately / Next Month..." }] },
        ...buildTailBlocks("animation"),
      ],
    },
  },
  {
    id: "social-media-manager",
    slug: "smm",
    type: "fulltime",
    menuIcon: "ri-share-circle-line",
    menuLabel: "Social Media Manager",
    eyebrow: "Full-Time Role",
    title: "Social Media Manager",
    requirementsTitle: "Requirements",
    tags: [
      { icon: "ri-map-pin-line", label: "Margao, Goa" },
      { icon: "ri-map-pin-line", label: "Curtorim, Goa" },
      { icon: "ri-map-pin-line", label: "São Jose de Areal, Goa" },
      { break: true },
      { icon: "ri-time-line", label: "Full-time" },
      { icon: "ri-time-line", label: "Part-time" },
      { icon: "ri-briefcase-line", label: "1–3 Years Experience" },
      { icon: "ri-money-dollar-circle-line", label: "Competitive Salary" },
      { icon: "ri-calendar-line", label: "Immediate Start" },
    ],
    overview: [
      "If you're someone who lives and breathes social media, loves spotting trends before everyone else, and knows what makes people stop scrolling, this role is for you. As our Social Media Manager, you'll be the driving force behind multiple brands, planning content, building strategies, managing campaigns, coordinating shoots, working closely with designers and editors, and ensuring every post has a purpose.",
      "You'll interact with clients, manage content calendars, keep communities engaged, track performance, and constantly look for ways to improve results. Every day is different, so we're looking for someone who's creative, organized, proactive, and enjoys turning ideas into content that not only looks good but delivers real impact. If you enjoy balancing creativity with strategy and love seeing brands grow because of the work you do, we'd love to have you on the team.",
    ],
    skills: null,
    responsibilities: [
      { icon: "ri-calendar-line", title: "Content Calendar", text: "Plan monthly content calendars across Instagram, Facebook, LinkedIn, and more." },
      { icon: "ri-pencil-line", title: "Copywriting", text: "Write engaging captions, CTAs, ad copy, and long-form content for various clients." },
      { icon: "ri-bar-chart-line", title: "Analytics & Reporting", text: "Track KPIs, analyse performance, and present monthly reports to clients." },
      { icon: "ri-megaphone-line", title: "Paid Campaigns", text: "Set up and optimise Meta Ads and Google Ads for client lead generation and reach." },
      { icon: "ri-chat-smile-2-line", title: "Community Care", text: "Monitor and respond to comments, direct messages, and brand mentions online." },
      { icon: "ri-fire-line", title: "Trend Auditing", text: "Identify trending audio tracks, viral formats, and digital themes weekly." },
    ],
    eligibility: [
      { icon: "ri-check-line", text: "Hands-on experience managing brand social accounts" },
      { icon: "ri-check-line", text: "Proficiency with Meta Business Suite, Creator Studio, and scheduling tools" },
      { icon: "ri-check-line", text: "Strong writing skills in English; Konkani/Hindi is a bonus" },
      { icon: "ri-check-line", text: "Knowledge of Meta Ads and Google Ads is a strong plus" },
      { icon: "ri-check-line", text: "Creative mindset with analytical thinking ability" },
      { icon: "ri-check-line", text: "Basic graphic design or video editing skills for quick content turns" },
      { icon: "ri-check-line", text: "Excellent organization skills to manage multiple client brand accounts" },
      { icon: "ri-information-line", text: "Salary based on experience, skillset, and client portfolio managed" },
    ],
    form: {
      position: "Social Media Manager",
      title: "Social Media Manager Application",
      subBefore: "Fields marked ",
      subAfter: " are required.",
      blocks: [
        { type: "section", label: "PERSONAL DETAILS" },
        { type: "row", fields: [
          { name: "fname", label: "First Name", required: true, type: "text", placeholder: "First name" },
          { name: "lname", label: "Last Name", required: true, type: "text", placeholder: "Last name" },
        ]},
        { type: "row", fields: [
          { name: "email", label: "Email", required: true, type: "email", placeholder: "you@email.com" },
          { name: "phone", label: "Phone", required: true, type: "tel", placeholder: "+91 XXXXX XXXXX" },
        ]},
        { type: "row", fields: [
          { name: "city", label: "City", required: true, type: "text", placeholder: "Your city" },
          { name: "exp", label: "Years of Experience", type: "select", defaultOption: "Select", options: ["Fresher", "Less than 1 year", "1–2 years", "3+ years"] },
        ]},
        { type: "full", field: { name: "platforms", label: "Platforms You've Worked On", type: "text", placeholder: "Instagram, Facebook, LinkedIn, Twitter..." } },
        { type: "section", label: "AVAILABILITY" },
        { type: "row", fields: [{ name: "start", label: "When Can You Start?", required: true, type: "text", placeholder: "Immediately / Next Month..." }] },
        ...buildTailBlocks("smm"),
      ],
    },
  },
  {
    id: "web-developer",
    slug: "webdev",
    type: "fulltime",
    menuIcon: "ri-code-box-line",
    menuLabel: "Web Developer",
    eyebrow: "Full-Time Role",
    title: "Web Developer",
    requirementsTitle: "Requirements",
    tags: [
      { icon: "ri-map-pin-line", label: "Margao, Goa" },
      { icon: "ri-map-pin-line", label: "São Jose de Areal, Goa" },
      { icon: "ri-map-pin-line", label: "Curtorim, Goa" },
      { break: true },
      { icon: "ri-time-line", label: "Full-time" },
      { icon: "ri-time-line", label: "Part-time" },
      { icon: "ri-briefcase-line", label: "1–4 Years Experience" },
      { icon: "ri-money-dollar-circle-line", label: "Competitive Salary" },
      { icon: "ri-calendar-line", label: "Immediate Start" },
    ],
    overview: [
      "We're looking for a Web Developer who enjoys building websites that are not just visually impressive but also fast, responsive, and easy to use. From business websites and landing pages to e-commerce stores and custom web solutions, you'll work on a variety of projects for clients across different industries.",
      "You'll collaborate closely with our designers and marketing team to turn creative ideas into seamless digital experiences, while ensuring every website is optimized for performance, functionality, and user experience. If you enjoy solving problems, writing clean code, keeping up with modern web technologies, and creating websites that make a lasting impression, you'll fit right in.",
    ],
    skills: { label: "Technologies & Tools", text: "WordPress, Elementor, HTML5, CSS3, JavaScript, PHP, WooCommerce, Git & GitHub, React.js, Next.js, Django MySQL" },
    responsibilities: [
      { icon: "ri-global-line", title: "WordPress Development", text: "Build and customise WordPress sites with Elementor, Divi, or custom PHP themes." },
      { icon: "ri-shopping-cart-line", title: "E-Commerce", text: "Set up and manage WooCommerce stores with custom product flows and payment gateways." },
      { icon: "ri-speed-line", title: "Performance Optimisation", text: "Ensure fast load times, Core Web Vitals, and SEO-friendly code across all projects." },
      { icon: "ri-code-s-slash-line", title: "Custom Integrations", text: "Connect third-party APIs, CRMs, and tools to client websites as required." },
      { icon: "ri-shield-keyhole-line", title: "Site Security", text: "Implement security plugins, SSL certificates, regular backups, and updates." },
      { icon: "ri-device-line", title: "Device Testing", text: "Perform rigorous cross-browser and cross-device testing for seamless UX." },
    ],
    eligibility: [
      { icon: "ri-check-line", text: "Strong HTML, CSS, JavaScript fundamentals" },
      { icon: "ri-check-line", text: "Hands-on experience with WordPress, Elementor, and WooCommerce" },
      { icon: "ri-check-line", text: "Knowledge of PHP and MySQL is required" },
      { icon: "ri-check-line", text: "Understanding of SEO best practices in web development" },
      { icon: "ri-check-line", text: "Ability to read and adapt existing code bases" },
      { icon: "ri-check-line", text: "Familiarity with Git version control and staging environment setups" },
      { icon: "ri-check-line", text: "Basic knowledge of modern JavaScript frameworks (React, Vue) is a plus" },
      { icon: "ri-information-line", text: "Salary based on experience, technical depth, and portfolio quality" },
    ],
    form: {
      position: "Web Developer",
      title: "Web Developer Application",
      subBefore: "Fields marked ",
      subAfter: " are required.",
      blocks: [
        { type: "section", label: "PERSONAL DETAILS" },
        { type: "row", fields: [
          { name: "fname", label: "First Name", required: true, type: "text", placeholder: "First name" },
          { name: "lname", label: "Last Name", required: true, type: "text", placeholder: "Last name" },
        ]},
        { type: "row", fields: [
          { name: "email", label: "Email", required: true, type: "email", placeholder: "you@email.com" },
          { name: "phone", label: "Phone", required: true, type: "tel", placeholder: "+91 XXXXX XXXXX" },
        ]},
        { type: "row", fields: [
          { name: "city", label: "City", required: true, type: "text", placeholder: "Your city" },
          { name: "exp", label: "Years of Experience", type: "select", defaultOption: "Select", options: ["Fresher", "Less than 1 year", "1–2 years", "3–5 years", "5+ years"] },
        ]},
        { type: "full", field: { name: "stack", label: "Tech Stack / Skills", type: "text", placeholder: "WordPress, PHP, JavaScript, React..." } },
        { type: "section", label: "AVAILABILITY" },
        { type: "row", fields: [{ name: "start", label: "When Can You Start?", required: true, type: "text", placeholder: "Immediately / Next Month..." }] },
        ...buildTailBlocks("webdev"),
      ],
    },
  },
  {
    id: "seo-expert",
    slug: "seo",
    type: "fulltime",
    menuIcon: "ri-search-eye-line",
    menuLabel: "SEO Expert",
    eyebrow: "Full-Time Role",
    title: "SEO Expert",
    requirementsTitle: "Requirements",
    tags: [
      { icon: "ri-map-pin-line", label: "Margao, Goa" },
      { icon: "ri-map-pin-line", label: "Curtorim, Goa" },
      { icon: "ri-map-pin-line", label: "São Jose de Areal, Goa" },
      { break: true },
      { icon: "ri-time-line", label: "Full-time" },
      { icon: "ri-time-line", label: "Part-time" },
      { icon: "ri-briefcase-line", label: "Fresher / Experienced" },
      { icon: "ri-money-dollar-circle-line", label: "Competitive Salary" },
      { icon: "ri-calendar-line", label: "Immediate Start" },
    ],
    overview: [
      "Flashlab Creative is looking for curious and driven minds who are excited about search, content, and everything that helps brands show up where it matters. As an SEO Expert, you’ll work closely with our digital marketing team and real clients to improve visibility, boost rankings, and drive meaningful organic growth across different industries.",
      "From keyword research and on-page optimisation to content ideas, technical SEO, and performance tracking, you’ll be involved in everything that shapes how brands are discovered online. If you enjoy working with data, understanding user behaviour, and turning insights into strategy that actually moves rankings - this role is for you.",
    ],
    skills: { label: "Technologies & Tools", text: "Google Analytics, Google Search Console SEMrush, Ahrefs, Google Keyword Planner, Screaming Frog SEO Spider" },
    responsibilities: [
      { icon: "ri-search-line", title: "Keyword Research", text: "Identify high-impact keywords and search opportunities to drive relevant organic traffic." },
      { icon: "ri-file-text-line", title: "On-Page SEO", text: "Optimise meta tags, headings, content structure, and internal linking for maximum authority." },
      { icon: "ri-links-line", title: "Link Building", text: "Develop and execute ethical backlink strategies to grow domain authority." },
      { icon: "ri-tools-line", title: "Technical SEO", text: "Audit and fix crawlability, site speed, schema, and Core Web Vitals issues." },
      { icon: "ri-bar-chart-2-line", title: "Analytics & Reporting", text: "Track and report on organic performance using Google Analytics and Search Console." },
      { icon: "ri-map-pin-line", title: "Local SEO", text: "Help Goa-based businesses dominate local search and Google Business Profiles." },
      { icon: "ri-line-chart-line", title: "Competitor Audit", text: "Audit competitor backlinks, search rankings, and content structure regularly." },
      { icon: "ri-article-line", title: "Content Layout", text: "Guide the copy team with search-optimized article briefs and heading systems." },
    ],
    eligibility: [
      { icon: "ri-check-line", text: "Willing to learn 100% attitude and curiosity are key" },
      { icon: "ri-check-line", text: "Familiarity with SEO strategies and compliance is a strong advantage" },
      { icon: "ri-check-line", text: "Knowledge of Google Analytics, Search Console, Ahrefs, or SEMrush is a plus" },
      { icon: "ri-check-line", text: "Dedicated, enthusiastic, and interested in long-term growth" },
      { icon: "ri-check-line", text: "Basic knowledge of HTML/CSS structure is a strong advantage" },
      { icon: "ri-check-line", text: "Strong analytical skills and comfort using Excel or Google Sheets" },
      { icon: "ri-information-line", text: "Salary based on skillset, creativeness, mindset, and experience" },
    ],
    form: {
      position: "SEO Expert",
      title: "SEO Expert Application",
      subBefore: "Fields marked ",
      subAfter: " are required.",
      blocks: [
        { type: "section", label: "PERSONAL DETAILS" },
        { type: "row", fields: [
          { name: "fname", label: "First Name", required: true, type: "text", placeholder: "First name" },
          { name: "lname", label: "Last Name", required: true, type: "text", placeholder: "Last name" },
        ]},
        { type: "row", fields: [
          { name: "email", label: "Email", required: true, type: "email", placeholder: "you@email.com" },
          { name: "phone", label: "Phone", required: true, type: "tel", placeholder: "+91 XXXXX XXXXX" },
        ]},
        { type: "row", fields: [
          { name: "city", label: "City", required: true, type: "text", placeholder: "Your city" },
          { name: "exp", label: "Years of Experience", required: true, type: "select", defaultOption: "Select", options: ["Fresher", "Less than 1 year", "1–2 years", "2–4 years", "4+ years"] },
        ]},
        { type: "full", field: { name: "tools", label: "SEO Tools Familiar With", type: "text", placeholder: "Ahrefs, SEMrush, GSC, Analytics..." } },
        { type: "section", label: "AVAILABILITY" },
        { type: "row", fields: [{ name: "start", label: "When Can You Start?", required: true, type: "text", placeholder: "Immediately / Next Month..." }] },
        ...buildTailBlocks("seo"),
      ],
    },
  },
  {
    id: "app-developer",
    slug: "appdev",
    type: "fulltime",
    menuIcon: "ri-smartphone-line",
    menuLabel: "App Developer",
    eyebrow: "Full-Time Role",
    title: "App Developer",
    requirementsTitle: "Requirements",
    tags: [
      { icon: "ri-map-pin-line", label: "Margao, Goa" },
      { icon: "ri-map-pin-line", label: "Curtorim, Goa" },
      { icon: "ri-map-pin-line", label: "São Jose de Areal, Goa" },
      { break: true },
      { icon: "ri-time-line", label: "Full-time" },
      { icon: "ri-time-line", label: "Part-time" },
      { icon: "ri-briefcase-line", label: "1–4 Years Experience" },
      { icon: "ri-money-dollar-circle-line", label: "Competitive Salary" },
      { icon: "ri-calendar-line", label: "Immediate Start" },
    ],
    overview: [
      "As an App Developer at Flashlab, you’ll build iOS and Android apps that don’t just function well - they feel great to use. From early wireframes to final launch on the App Store and Play Store, you’ll take ideas and turn them into real, working products for e-commerce brands, startups, and growing businesses.",
      "This is a hands-on role where you’ll have full ownership of the build process, working across React Native, Flutter, or native development depending on the project. What matters most is your ability to create smooth, reliable apps with strong attention to detail and user experience - apps that people actually enjoy interacting with. If you like building things from scratch and seeing them come alive in users’ hands, you’ll fit right in here.",
    ],
    skills: null,
    responsibilities: [
      { icon: "ri-smartphone-line", title: "App Development", text: "Build cross-platform or native mobile apps for iOS and Android from scratch." },
      { icon: "ri-layout-line", title: "UI/UX Implementation", text: "Translate Figma or design specs into pixel-perfect, responsive app interfaces." },
      { icon: "ri-database-line", title: "Backend Integration", text: "Connect apps to REST APIs, Firebase, or custom backend services." },
      { icon: "ri-bug-line", title: "Testing & Deployment", text: "QA, debug, and manage app store submissions for Google Play and Apple App Store." },
      { icon: "ri-refresh-line", title: "State Management", text: "Use clean state management paradigms for reliable performance and scaling." },
      { icon: "ri-cpu-line", title: "Performance Tuning", text: "Optimize frame rates, load times, and API integration for smooth responsiveness." },
    ],
    eligibility: [
      { icon: "ri-check-line", text: "Experience with React Native, Flutter, Swift, or Kotlin" },
      { icon: "ri-check-line", text: "Portfolio with at least one published or demo-ready app" },
      { icon: "ri-check-line", text: "Understanding of REST APIs and JSON data handling" },
      { icon: "ri-check-line", text: "Familiarity with Firebase, push notifications, and app store guidelines" },
      { icon: "ri-check-line", text: "Familiarity with app store deployment pipelines and release guidelines" },
      { icon: "ri-check-line", text: "Good understanding of Agile development practices and workflows" },
      { icon: "ri-information-line", text: "Salary based on technical skillset, app portfolio, and experience" },
    ],
    form: {
      position: "App Developer",
      title: "App Developer Application",
      subBefore: "Fields marked ",
      subAfter: " are required.",
      blocks: [
        { type: "section", label: "PERSONAL DETAILS" },
        { type: "row", fields: [
          { name: "fname", label: "First Name", required: true, type: "text", placeholder: "First name" },
          { name: "lname", label: "Last Name", required: true, type: "text", placeholder: "Last name" },
        ]},
        { type: "row", fields: [
          { name: "email", label: "Email", required: true, type: "email", placeholder: "you@email.com" },
          { name: "phone", label: "Phone", required: true, type: "tel", placeholder: "+91 XXXXX XXXXX" },
        ]},
        { type: "row", fields: [
          { name: "city", label: "City", required: true, type: "text", placeholder: "Your city" },
          { name: "exp", label: "Years of Experience", required: true, type: "select", defaultOption: "Select", options: ["Fresher", "Less than 1 year", "1–2 years", "2–4 years", "4+ years"] },
        ]},
        { type: "standalone", field: { name: "framework", label: "Primary Framework", required: true, type: "select", defaultOption: "Select", options: ["React Native", "Flutter", "Swift (iOS)", "Kotlin (Android)", "Other"] } },
        { type: "section", label: "AVAILABILITY" },
        { type: "row", fields: [{ name: "start", label: "When Can You Start?", required: true, type: "text", placeholder: "Immediately / Next Month..." }] },
        ...buildTailBlocks("appdev"),
      ],
    },
  },
];

/* ============================================================
   PURE HELPERS (no state needed)
   ============================================================ */

function renderFormField(field, prefix = "") {
  const { name, label, required, type, placeholder, options, defaultOption, id, onChange } = field;
  const fieldId = id || (prefix ? `${prefix}-${name}` : undefined);
  const labelText = required ? `${label} *` : label;

  if (type === "select") {
    return (
      <>
        <label htmlFor={fieldId}>{labelText}</label>
        <select name={name} id={fieldId} required={!!required} defaultValue="" onChange={onChange}>
          <option value="">{defaultOption || "Select"}</option>
          {options.map((opt) => {
            const value = typeof opt === "string" ? opt : opt.value;
            const optLabel = typeof opt === "string" ? opt : opt.label;
            return (
              <option key={value} value={value}>
                {optLabel}
              </option>
            );
          })}
        </select>
      </>
    );
  }

  if (type === "textarea") {
    return (
      <>
        <label htmlFor={fieldId}>{labelText}</label>
        <textarea id={fieldId} name={name} placeholder={placeholder} required={!!required}></textarea>
      </>
    );
  }

  return (
    <>
      <label htmlFor={fieldId}>{labelText}</label>
      <input id={fieldId} type={type} name={name} placeholder={placeholder} required={!!required} />
    </>
  );
}

/* Only the fields the applicant actually filled in reach the email. */
function buildMailBody(intro, pairs, outro) {
  const lines = pairs
    .filter(([, value]) => value && String(value).trim())
    .map(([label, value]) => `${label}: ${value}`);
  return intro + lines.join("\n") + outro;
}

const MAIL_OUTRO =
  "\n\nNote: Resume/CV was attached via the upload field. Please request it separately if not received.";

/* A role pre-selected from the footer or another page. */
function readPendingRole() {
  try {
    const role = sessionStorage.getItem("openRole");
    return role && POSITIONS.some((pos) => pos.id === role) ? role : null;
  } catch {
    return null;
  }
}

function renderParagraphs(paragraphs) {
  const nodes = [];
  paragraphs.forEach((para, i) => {
    nodes.push(para);
    if (i < paragraphs.length - 1) {
      nodes.push(<br key={`br1-${i}`} />);
      nodes.push(<br key={`br2-${i}`} />);
    }
  });
  return nodes;
}

/* ============================================================
   COMPONENT
   ============================================================ */

export default function CareerHome() {
  const [activeRole, setActiveRole] = useState(() => readPendingRole() || "graphic-designer");
  const [activeFilter, setActiveFilter] = useState("all");
  const [detailsOpenMap, setDetailsOpenMap] = useState({});
  const [formOpenMap, setFormOpenMap] = useState({});
  const [resumeFiles, setResumeFiles] = useState({});
  const [dragoverZones, setDragoverZones] = useState({});
  const [openApplicationOpen, setOpenApplicationOpen] = useState(false);
  const [openRoleType, setOpenRoleType] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [expandedTestimonials, setExpandedTestimonials] = useState({});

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

  // MARQUEE — same seamless infinite-loop clone/measure behavior as main.js
  useEffect(() => {
    document.querySelectorAll(".marquee-track, .marquee-track-outer").forEach((track) => {
      if (track.dataset.marqueeCloned) return;
      const originals = Array.from(track.children);
      if (!originals.length) return;

      originals.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
      });
      track.dataset.marqueeCloned = "true";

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
    });
  }, []);

  // SESSIONSTORAGE — scroll to the role pre-selected by footer / other-page
  // links. The role itself is seeded by useState above.
  useEffect(() => {
    if (!readPendingRole()) return undefined;
    const timer = setTimeout(() => {
      try {
        sessionStorage.removeItem("openRole");
      } catch {
        /* storage is unavailable in some private-browsing modes */
      }
      const section = document.getElementById("open-positions");
      if (!section) return;
      const nb = document.getElementById("navbar");
      const offset = nb ? nb.offsetHeight + 8 : 0;
      window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  function handleFilterChange(key) {
    setActiveFilter(key);
    if (key === "all") return;
    const current = POSITIONS.find((pos) => pos.id === activeRole);
    if (current && current.type === key) return;
    const first = POSITIONS.find((pos) => pos.type === key);
    if (first) setActiveRole(first.id);
  }

  function handleSelectRole(position) {
    setActiveRole(position.id);
    if (window.innerWidth < 960) {
      requestAnimationFrame(() => {
        document.getElementById(`role-${position.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  function handleToggleDetails(position) {
    setDetailsOpenMap((prev) => {
      const next = { ...prev, [position.id]: !prev[position.id] };
      if (next[position.id]) {
        requestAnimationFrame(() => {
          document.getElementById(`${position.slug}-details`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      }
      return next;
    });
  }

  function handleToggleForm(position) {
    setFormOpenMap((prev) => {
      const next = { ...prev, [position.id]: !prev[position.id] };
      if (next[position.id]) {
        requestAnimationFrame(() => {
          document.getElementById(`${position.slug}-form`)?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      return next;
    });
  }

  function handleToggleOpenForm() {
    setOpenApplicationOpen((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => {
          document.getElementById("open-application-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
      }
      return next;
    });
  }

  // The FAQ questions and the role menu are divs/lis, so they need explicit keys.
  function keyActivate(handler) {
    return (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handler();
      }
    };
  }

  function handleFaqToggle(index) {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  }

  function handleTestiToggle(id) {
    setExpandedTestimonials((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleResumeChange(e, chosenId) {
    const file = e.target.files && e.target.files[0];
    if (!file) {
      setResumeFiles((prev) => ({ ...prev, [chosenId]: "" }));
      return;
    }
    if (file.type !== "application/pdf") {
      alert("Please upload a PDF file only.");
      e.target.value = "";
      setResumeFiles((prev) => ({ ...prev, [chosenId]: "" }));
      return;
    }
    if (file.size > RESUME_MAX_SIZE) {
      alert("File size must be under 5MB.");
      e.target.value = "";
      setResumeFiles((prev) => ({ ...prev, [chosenId]: "" }));
      return;
    }
    setResumeFiles((prev) => ({ ...prev, [chosenId]: file.name }));
  }

  function handleDragOver(e, zoneId) {
    e.preventDefault();
    setDragoverZones((prev) => ({ ...prev, [zoneId]: true }));
  }

  function handleDragLeave(zoneId) {
    setDragoverZones((prev) => ({ ...prev, [zoneId]: false }));
  }

  function handleDrop(zoneId) {
    setDragoverZones((prev) => ({ ...prev, [zoneId]: false }));
  }

  function handleFormSubmit(e, positionName) {
    e.preventDefault();
    const form = e.target;
    const get = (n) => {
      const el = form.querySelector(`[name="${n}"]`);
      return el ? el.value.trim() : "";
    };
    const to = "flashlabhr@gmail.com";
    const cc = "ankith@flashlabcreative.com";
    const subject = `Career Application — ${positionName} | Flashlab Creative`;
    const body = buildMailBody(
      "New Career Application — Flashlab Creative\n\n",
      [
        ["Position", positionName],
        ["Name", `${get("fname")} ${get("lname")}`.trim()],
        ["Email", get("email")],
        ["Phone", get("phone")],
        ["City", get("city")],
        ["College", get("college")],
        ["Course", get("course")],
        ["Graduation Year", get("graduation")],
        ["Area of Interest", get("interest")],
        ["Experience", get("exp")],
        ["Primary Software", get("software")],
        ["Primary Framework", get("framework")],
        ["Previous Job Title", get("prev")],
        ["Platforms", get("platforms")],
        ["Tech Stack", get("stack")],
        ["SEO Tools", get("tools")],
        ["Duration", get("duration")],
        ["Open to Full-Time", get("fulltime")],
        ["When Can Start", get("start")],
        ["Portfolio", get("portfolio")],
        ["Instagram", get("instagram")],
        ["LinkedIn", get("linkedin")],
        ["Why Join", get("why")],
        ["Heard From", get("heard")],
      ],
      MAIL_OUTRO
    );
    window.location.href = `mailto:${to}?cc=${encodeURIComponent(cc)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function handleOpenFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const get = (n) => {
      const el = form.querySelector(`[name="${n}"]`);
      return el ? el.value.trim() : "";
    };
    const to = "flashlabhr@gmail.com";
    const cc = "ankith@flashlabcreative.com";
    const subject = `Open Application — ${get("role_name")} | Flashlab Creative`;
    const body = buildMailBody(
      "Open Application — Flashlab Creative\n\n",
      [
        ["Name", `${get("fname")} ${get("lname")}`.trim()],
        ["Email", get("email")],
        ["Phone", get("phone")],
        ["City", get("city")],
        ["Role Type", get("role_type")],
        ["Role Applied For", get("role_name")],
        ["Internship Duration", get("intern_duration")],
        ["Open to Full-Time", get("convert_fulltime")],
        ["Notice Period / Start", get("notice")],
        ["Expected Salary", get("salary")],
        ["Why This Role", get("why_role")],
        ["How Company Benefits", get("company_benefit")],
        ["Portfolio / Resume", get("portfolio")],
        ["Instagram", get("instagram")],
        ["LinkedIn", get("linkedin")],
        ["Heard From", get("heard")],
      ],
      MAIL_OUTRO
    );
    window.location.href = `mailto:${to}?cc=${encodeURIComponent(cc)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function renderResumeUpload(slug) {
    const zoneId = `${slug}-resume-zone`;
    const chosenId = `${slug}-resume-chosen`;
    const inputId = `${slug}-resume-input`;
    const fileName = resumeFiles[chosenId];
    return (
      <>
        <label htmlFor={inputId}>
          Resume / CV{" "}
          <span style={{ color: "var(--muted)", fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>
            (Optional)
          </span>
        </label>
        <div
          className={`resume-upload-zone${dragoverZones[zoneId] ? " dragover" : ""}`}
          id={zoneId}
          onDragOver={(e) => handleDragOver(e, zoneId)}
          onDragLeave={() => handleDragLeave(zoneId)}
          onDrop={() => handleDrop(zoneId)}
        >
          <input type="file" id={inputId} name="resume" accept=".pdf" data-resume-chosen={chosenId} onChange={(e) => handleResumeChange(e, chosenId)} />
          <div className="resume-upload-icon"><i className="ri-file-pdf-2-line"></i></div>
          <div className="resume-upload-primary"><span>Click to upload</span> or drag &amp; drop</div>
          <div className="resume-upload-hint">Upload file in PDF format &nbsp; &nbsp; Max 5MB</div>
        </div>
        <div className={`resume-file-chosen${fileName ? " visible" : ""}`} id={chosenId}>
          <i className="ri-file-pdf-2-line"></i><span>{fileName || ""}</span>
        </div>
      </>
    );
  }

  const openField = (field) => renderFormField(field, "open");

  function renderFormBlock(block, key, prefix) {
    switch (block.type) {
      case "section":
        return (
          <div className="pos-section-title" style={{ marginTop: "24px" }} key={key}>
            {block.label}
          </div>
        );
      case "row":
        return (
          <div className="form-row" key={key}>
            {block.fields.map((f) => (
              <div className="form-field" key={f.name}>{renderFormField(f, prefix)}</div>
            ))}
          </div>
        );
      case "full":
        return (
          <div className="form-field full" style={{ marginBottom: "14px" }} key={key}>
            {renderFormField(block.field, prefix)}
          </div>
        );
      case "standalone":
        return (
          <div className="form-field" style={{ marginBottom: "14px" }} key={key}>
            {renderFormField(block.field, prefix)}
          </div>
        );
      case "resume":
        return (
          <div className="form-field full" style={{ marginBottom: "14px" }} key={key}>
            {renderResumeUpload(block.slug)}
          </div>
        );
      case "submit":
        return (
          <button type="submit" className="form-submit" key={key}>
            Submit Application <i className="ri-send-plane-line"></i>
          </button>
        );
      default:
        return null;
    }
  }

  function renderPositionForm(position) {
    return (
      <div className={`pos-form-wrap${formOpenMap[position.id] ? " open" : ""}`} id={`${position.slug}-form`}>
        <button type="button" className="form-close-btn" onClick={() => handleToggleForm(position)}>
          <i className="ri-arrow-left-line"></i> Back to Overview
        </button>
        <div className="pos-form-title">{position.form.title}</div>
        <p className="pos-form-sub">
          {position.form.subBefore}
          <span style={{ color: "var(--accent)" }}>*</span>
          {position.form.subAfter}
        </p>
        <form data-position={position.form.position} onSubmit={(e) => handleFormSubmit(e, position.form.position)}>
          {position.form.blocks.map((block, i) => renderFormBlock(block, i, position.slug))}
        </form>
      </div>
    );
  }

  function renderPositionDetail(position) {
    return (
      <div className={`pos-detail${activeRole === position.id ? " active" : ""}`} id={`role-${position.id}`} key={position.id}>
        <span className="pos-eyebrow">&mdash; {position.eyebrow}</span>
        <div className="pos-title">{position.title}</div>
        <div className="pos-tags">
          {position.tags.map((tag, i) =>
            tag.break ? (
              <span className="pos-tag-break" key={i}></span>
            ) : (
              <span className="pos-tag" key={i}>
                {tag.icon && <i className={tag.icon}></i>} {tag.label}
              </span>
            )
          )}
        </div>
        {position.overview.map((para, i) => (
          <p className="pos-overview" key={i}>{para}</p>
        ))}
        {position.skills && (
          <p className="pos-overview">
            <b>{position.skills.label}</b><br />
            {position.skills.text}
          </p>
        )}
        <div className="pos-actions">
          <button type="button" className="btn-primary" onClick={() => handleToggleDetails(position)}>
            {detailsOpenMap[position.id] ? (
              <>Hide Details <i className="ri-arrow-up-s-line"></i></>
            ) : (
              <>View Job Details <i className="ri-arrow-down-s-line"></i></>
            )}
          </button>
          <button type="button" className="btn-outline-accent" onClick={() => handleToggleForm(position)}>
            Apply Now <i className="ri-send-plane-line"></i>
          </button>
        </div>
        <div className={`pos-expanded${detailsOpenMap[position.id] ? " open" : ""}`} id={`${position.slug}-details`}>
          <div className="pos-section-title">What You'll Do</div>
          <div className="pos-resp-grid">
            {position.responsibilities.map((r, i) => (
              <div className="pos-resp-card" key={i}>
                <i className={r.icon}></i><strong>{r.title}</strong>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
          <div className="pos-section-title">{position.requirementsTitle}</div>
          <ul className="pos-elig-list">
            {position.eligibility.map((item, i) => (
              <li className="pos-elig-item" key={i}>
                <i className={item.icon}></i><span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
        {renderPositionForm(position)}
      </div>
    );
  }

  function renderMenuItem(position) {
    const visible = activeFilter === "all" || activeFilter === position.type;
    return (
      <li
        key={position.id}
        className={`pos-menu-item${activeRole === position.id ? " active" : ""}`}
        data-role={position.id}
        data-type={position.type}
        style={{ display: visible ? "" : "none" }}
        role="button"
        tabIndex={visible ? 0 : -1}
        aria-pressed={activeRole === position.id}
        onClick={() => handleSelectRole(position)}
        onKeyDown={keyActivate(() => handleSelectRole(position))}
      >
        <i className={position.menuIcon}></i> {position.menuLabel} <span className="pos-menu-badge">Open</span>
      </li>
    );
  }

  function renderTestimonial(t) {
    const isExpanded = !!expandedTestimonials[t.id];
    return (
      <div className={`testi-card reveal${isExpanded ? " expanded" : ""}`} id={t.id} key={t.id}>
        <div className="testi-stars">{"★".repeat(t.stars)}</div>
        <div className="testi-text-wrap">
          <p>{renderParagraphs(t.paragraphs)}</p>
        </div>
        <button type="button" className={`testi-viewmore${isExpanded ? " expanded" : ""}`} data-testi={t.id} onClick={() => handleTestiToggle(t.id)}>
          {isExpanded ? "View Less " : "View More "}<i className="ri-arrow-down-s-line"></i>
        </button>
        <div className="testi-author">
          <div className="testi-initial">{t.initial}</div>
          <div>
            <div className="testi-name">{t.name}</div>
            <div className="testi-role">{t.role}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="career-page">
      {/* HERO */}
      <section className="career-hero">
        <div className="wrap">
          <div className="hero-inner">
            <div className="reveal">
              <div className="hero-tag"><i className="ri-briefcase-4-line"></i> We're Hiring</div>
              <h1 className="hero-h1">Build Your<br /><em>Career With Us</em></h1>
              <p className="hero-desc">Start your career at one of Goa’s most dynamic creative agencies. Work with real brands, take on real projects, and build the skills and experience that give your career a strong foundation.</p>
              <div className="hero-actions desktop-hero-actions">
                <a href="#open-positions" className="btn-primary">View Open Positions <i className="ri-arrow-down-line"></i></a>
              </div>
            </div>
            <div className="reveal-right">
              <div className="hero-img-wrap">
                <img src="/images/team-collaboration-office-2.png" alt="Flashlab Creative Team" />
              </div>
            </div>
            <div className="hero-actions mobile-hero-actions reveal" style={{ width: "100%", animationDelay: "0.4s" }}>
              <a href="#open-positions" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                View Open Positions <i className="ri-arrow-down-line"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* LIFE AT FLASHLAB */}
      <section className="life-section">
        <div className="wrap">
          <div className="sec-header centered reveal">
            <span className="sec-eyebrow">&mdash; Our Culture</span>
            <h2 className="sec-heading">Life at <em>FLASHLAB CREATIVE</em></h2>
            <p className="sec-sub">Work hard, play harder inside our studio, every day brings something new. Here's a glimpse into the world you'd be joining.</p>
          </div>
        </div>
        <div style={{ width: "min(1300px,96%)", margin: "0 auto" }}>
          <div className="life-collage reveal">
            {LIFE_CELLS.map((cell, i) => (
              <div className="life-cell" key={i}>
                <img src={cell.src} alt={cell.alt} loading="lazy" decoding="async" />
                <div className="life-cell-overlay"><span className="life-cell-label">{cell.label}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PERKS & BENEFITS */}
      <section className="perks-section">
        <div className="wrap">
          <div className="sec-header centered reveal">
            <span className="sec-eyebrow">&mdash; Why Flashlab Creative</span>
            <h2 className="sec-heading">Perks &amp; <em>Benefits</em></h2>
            <p className="sec-sub">Every role at Flashlab Creative comes with real responsibility, real mentorship, and real rewards from day one.</p>
          </div>
          <div className="perks-grid">
            {PERKS.map((perk, i) => (
              <div className="perk-card reveal" style={{ "--delay": perk.delay }} key={i}>
                <div className="perk-icon"><i className={perk.icon}></i></div>
                <div className="perk-title">{perk.title}</div>
                <p className="perk-desc">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {MARQUEE_ITEMS.map((item, i) => <span key={i}>{item}</span>)}
        </div>
      </div>

      {/* VIEW AVAILABLE POSITIONS */}
      <section className="positions-section" id="open-positions">
        <div className="wrap">
          <div className="sec-header centered reveal">
            <span className="sec-eyebrow">&mdash; Open Roles</span>
            <h2 className="sec-heading">View Available <em>Positions</em></h2>
            <p className="sec-sub">Select a role from the menu to see overview, job details, and apply all in one place.</p>
          </div>

          <div className="positions-layout reveal">
            {/* LEFT MENU */}
            <div className="pos-menu">
              <div className="pos-menu-title">Open Positions</div>
              <div className="pos-filter-tabs">
                {[
                  { key: "all", label: "All" },
                  { key: "fulltime", label: "Full-Time" },
                  { key: "internship", label: "Internship" },
                ].map((tab) => (
                  <button
                    type="button"
                    key={tab.key}
                    className={`pos-filter-tab${activeFilter === tab.key ? " active" : ""}`}
                    data-filter={tab.key}
                    onClick={() => handleFilterChange(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <ul className="pos-menu-list" id="posMenu">
                <li
                  className="pos-menu-group-label"
                  data-group="fulltime"
                  style={{ display: activeFilter === "all" || activeFilter === "fulltime" ? "" : "none" }}
                >
                  Full-Time Roles
                </li>
                {POSITIONS.filter((p) => p.type === "fulltime").map((position) => renderMenuItem(position))}
                <li
                  className="pos-menu-group-label"
                  data-group="internship"
                  style={{ display: activeFilter === "all" || activeFilter === "internship" ? "" : "none" }}
                >
                  Internships
                </li>
                {POSITIONS.filter((p) => p.type === "internship").map((position) => renderMenuItem(position))}
              </ul>
            </div>

            {/* RIGHT PANEL */}
            <div className="pos-panel">
              {POSITIONS.map((position) => renderPositionDetail(position))}
            </div>
          </div>

          {/* HR CONTACT STRIP */}
          <div className="hr-contact-strip reveal">
            <div className="hr-strip-left">
              <div className="hr-strip-icon"><i className="ri-customer-service-2-line"></i></div>
              <div className="hr-strip-text">
                <div className="hr-strip-label">&mdash; Talent Acquisition</div>
                <div className="hr-strip-headline">Have questions before you apply? Our HR team is ready to help.</div>
                <div className="hr-strip-sub">Reach out directly we respond to every serious inquiry within 2 working days.</div>
              </div>
            </div>
            <a href="mailto:careers@flashlabcreative.com" className="hr-strip-email">
              <i className="ri-mail-send-line"></i> careers@flashlabcreative.com
            </a>
          </div>

          {/* DON'T SEE YOUR ROLE */}
          <div className="no-role-inner reveal">
            <div>
              <h2 className="no-role-title">Don't See Your<br /><em>Role Listed?</em></h2>
              <p className="no-role-sub">
                We're always open to hearing from talented creatives even if your specific
                role isn't listed yet. Tell us what you do best and we'll be in touch when the right opportunity opens up.
                We hire for passion as much as we hire for skill.
              </p>
              <div className="no-role-actions">
                <Link to="/connect" className="btn-primary">
                  Contact Us <i className="ri-arrow-right-line"></i>
                </Link>
                <button type="button" className="btn-outline-accent" onClick={handleToggleOpenForm}>
                  Send Your Resume <i className="ri-send-plane-line"></i>
                </button>
              </div>
            </div>
            <div className="instagram-placeholder">
              <img src="/images/flashlab_office_under_200kb.jpg.jpeg" alt="Flashlab Creative office" loading="lazy" decoding="async" />
            </div>
          </div>

          {/* OPEN APPLICATION FORM */}
          <div className={`open-form-outer${openApplicationOpen ? " open" : ""}`} id="open-application-form">
            <div className="pos-form-wrap open" style={{ marginTop: 0 }}>
              <button type="button" className="form-close-btn" onClick={handleToggleOpenForm}>
                <i className="ri-arrow-left-line"></i> Close Form
              </button>
              <div className="pos-form-title">Open Application</div>
              <p className="pos-form-sub">
                Don't see your role? Tell us about yourself and why you'd be a great fit. Fields marked{" "}
                <span style={{ color: "var(--accent)" }}>*</span> are required.
              </p>
              <form data-open-form onSubmit={handleOpenFormSubmit}>
                <div className="pos-section-title" style={{ marginTop: "24px" }}>PERSONAL DETAILS</div>
                <div className="form-row">
                  <div className="form-field">{openField({ name: "fname", label: "First Name", required: true, type: "text", placeholder: "First name" })}</div>
                  <div className="form-field">{openField({ name: "lname", label: "Last Name", required: true, type: "text", placeholder: "Last name" })}</div>
                </div>
                <div className="form-row">
                  <div className="form-field">{openField({ name: "email", label: "Email", required: true, type: "email", placeholder: "you@email.com" })}</div>
                  <div className="form-field">{openField({ name: "phone", label: "Phone", required: true, type: "tel", placeholder: "+91 XXXXX XXXXX" })}</div>
                </div>
                <div className="form-row">
                  <div className="form-field">{openField({ name: "city", label: "City", required: true, type: "text", placeholder: "Your city" })}</div>
                </div>
                <div className="pos-section-title" style={{ marginTop: "24px" }}>ROLE TYPE</div>
                <div className="form-row">
                  <div className="form-field">
                    {openField({
                      name: "role_type",
                      label: "Are You Looking For?",
                      required: true,
                      type: "select",
                      id: "openRoleType",
                      defaultOption: "Select",
                      options: [
                        { value: "internship", label: "Internship" },
                        { value: "fulltime", label: "Full-Time Job" },
                      ],
                      onChange: (e) => setOpenRoleType(e.target.value),
                    })}
                  </div>
                </div>
                {openRoleType === "internship" && (
                  <div id="open-internship-fields">
                    <div className="form-row">
                      <div className="form-field">
                        {openField({ name: "intern_duration", label: "How Long Are You Available?", type: "select", defaultOption: "Select Duration", options: ["1 Month", "2 Months", "3 Months", "6 Months", "Flexible / Open Ended"] })}
                      </div>
                      <div className="form-field">
                        {openField({ name: "convert_fulltime", label: "Open To Full-Time Conversion?", type: "select", defaultOption: "Select", options: ["Yes", "No", "Maybe"] })}
                      </div>
                    </div>
                  </div>
                )}
                {openRoleType === "fulltime" && (
                  <div id="open-fulltime-fields">
                    <div className="form-row">
                      <div className="form-field">
                        {openField({ name: "notice", label: "Notice Period / When Can You Start?", required: true, type: "text", placeholder: "Immediately / 1 month notice..." })}
                      </div>
                      <div className="form-field">
                        {openField({ name: "salary", label: "Expected Salary (Annual)", type: "text", placeholder: "e.g. \u20B93.5 LPA or Open to discuss" })}
                      </div>
                    </div>
                  </div>
                )}
                <div className="pos-section-title" style={{ marginTop: "24px" }}>ROLE DETAILS</div>
                <div className="form-field full" style={{ marginBottom: "14px" }}>
                  {openField({ name: "role_name", label: "What Role Are You Applying For?", required: true, type: "text", placeholder: "e.g. Video Editor, Photographer, Content Writer..." })}
                </div>
                <div className="form-field full" style={{ marginBottom: "14px" }}>
                  {openField({ name: "why_role", label: "Why This Specific Role at Flashlab Creative?", required: true, type: "textarea", placeholder: "Tell us what draws you to this particular role and why you're the right person for it..." })}
                </div>
                <div className="form-field full" style={{ marginBottom: "14px" }}>
                  {openField({ name: "company_benefit", label: "How Will the Company Benefit From You?", required: true, type: "textarea", placeholder: "What value, skills, or perspective do you bring that will make a measurable difference at Flashlab Creative?" })}
                </div>
                <div className="pos-section-title" style={{ marginTop: "24px" }}>SHOW US WHO YOU ARE</div>
                <div className="form-row">
                  <div className="form-field">{openField({ name: "instagram", label: "Instagram Handle", type: "text", placeholder: "@yourhandle" })}</div>
                  <div className="form-field">{openField({ name: "linkedin", label: "LinkedIn Profile", type: "url", placeholder: "https://linkedin.com/in/yourprofile" })}</div>
                </div>
                <div className="form-field full" style={{ marginBottom: "14px" }}>
                  {openField({ name: "portfolio", label: "Portfolio / Resume Link", type: "url", placeholder: "https://yourportfolio.com or Google Drive link" })}
                </div>
                <div className="form-row">
                  <div className="form-field">{openField({ name: "heard", label: "Where Did You Hear About Us?", required: true, type: "text", placeholder: "Instagram, Google, Friend..." })}</div>
                </div>
                <div className="pos-section-title" style={{ marginTop: "24px" }}>Upload Resume</div>
                <div className="form-field full" style={{ marginBottom: "14px" }}>
                  {renderResumeUpload("open")}
                </div>
                <button type="submit" className="form-submit">Submit Application <i className="ri-send-plane-line"></i></button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — INTERNSHIP */}
      <section className="testimonials-section internship-testimonials">
        <div className="wrap">
          <div className="sec-header centered reveal">
            <span className="sec-eyebrow">&mdash; Internship Experiences</span>
            <h2 className="sec-heading">What Our <em>Interns Say</em></h2>
            <p className="sec-sub">Hear from interns who learned, explored, and grew with Flashlab Creative.</p>
          </div>
          <div className="testimonials-grid internship-grid">
            {INTERN_TESTIMONIALS.map((t) => renderTestimonial(t))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — FULL TIME */}
      <section className="testimonials-section fulltime-testimonials">
        <div className="wrap">
          <div className="sec-header centered reveal">
            <span className="sec-eyebrow">&mdash; Full-Time Experiences</span>
            <h2 className="sec-heading">Life <em>After Joining</em></h2>
            <p className="sec-sub">Real experiences from the people who have built their careers with us.</p>
          </div>
          <div className="testimonials-grid fulltime-grid">
            {FULLTIME_TESTIMONIALS.map((t) => renderTestimonial(t))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section">
        <div className="wrap">
          <div className="faq-grid">
            <div className="faq-intro reveal-left">
              <span className="sec-eyebrow" style={{ marginBottom: "14px", display: "block" }}>&mdash; Got Questions?</span>
              <h2>Frequently<br />Asked <em>Questions</em></h2>
              <p>Looking for your next opportunity can feel overwhelming, and we know you probably have a few questions before applying. To make things easier, we've answered some of the most common questions about our hiring process, internships, and what it's like to work at FlashLab Creative. If you can't find the information you're looking for, don't hesitate to get in touch — we're always happy to help.</p>
              <Link to="/connect" className="faq-contact-btn">Contact Us <i className="ri-arrow-right-line"></i></Link>
            </div>
            <div className="faq-list reveal-right">
              {FAQS.map((faq, i) => (
                <div className="faq-item" key={i}>
                  <div
                    className={`faq-q${openFaqIndex === i ? " open" : ""}`}
                    role="button"
                    tabIndex={0}
                    aria-expanded={openFaqIndex === i}
                    onClick={() => handleFaqToggle(i)}
                    onKeyDown={keyActivate(() => handleFaqToggle(i))}
                  >
                    {faq.q}<i className="ri-add-line"></i>
                  </div>
                  <div className={`faq-a${openFaqIndex === i ? " open" : ""}`}>{faq.a}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
