/* =====================================================
   PORTFOLIO SCRIPT — Preloader, Typewriter, Scroll FX,
   Dynamic Skills/Services/Projects, Modal & EN/AR Toggle
   ===================================================== */

// 1. Preloader Intro Reveal
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.classList.add("hide");
  }, 1900);
});

// 2. Hero Typewriter Effect
const typeWords = [
  "Next.js Developer",
  "React.js Specialist",
  "Full-Stack Engineer",
  "Laravel & PHP Dev",
  "UI/UX Motion Builder"
];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;
const typeEl = document.getElementById("typewriter");

function runTypewriter() {
  const current = typeWords[wordIndex];
  if (!deleting) {
    typeEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(runTypewriter, 1500);
      return;
    }
  } else {
    typeEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % typeWords.length;
    }
  }
  setTimeout(runTypewriter, deleting ? 45 : 85);
}
runTypewriter();

// 3. Skills Data (16 cards matching reference grid)
const skills = [
  { name: "React JS", icon: "fa-brands fa-react", color: "#61dafb" },
  { name: "JavaScript", icon: "fa-brands fa-js", color: "#f7df1e" },
  { name: "HTML", icon: "fa-brands fa-html5", color: "#e34f26" },
  { name: "CSS", icon: "fa-brands fa-css3-alt", color: "#2965f1" },
  { name: "Tailwind", icon: "fa-solid fa-wind", color: "#38bdf8" },
  { name: "Bootstrap", icon: "fa-brands fa-bootstrap", color: "#a855f7" },
  { name: "TypeScript", icon: "fa-solid fa-code", color: "#3178c6" },
  { name: "PHP", icon: "fa-brands fa-php", color: "#8993be" },
  { name: "Laravel", icon: "fa-brands fa-laravel", color: "#ff2d20" },
  { name: "Git & GitHub", icon: "fa-brands fa-github", color: "#e4e4e7" },
  { name: "GSAP", icon: "fa-solid fa-bolt", color: "#88ce02" },
  { name: "Firebase", icon: "fa-solid fa-fire", color: "#ffca28" },
  { name: "Redux", icon: "fa-solid fa-diagram-project", color: "#764abc" },
  { name: "Vite", icon: "fa-solid fa-rocket", color: "#bd34fe" },
  { name: "Figma", icon: "fa-brands fa-figma", color: "#f24e1e" },
  { name: "Framer Motion", icon: "fa-solid fa-wave-square", color: "#ec4899" }
];

const skillsGrid = document.getElementById("skillsGrid");
skillsGrid.innerHTML = skills
  .map(
    (s, i) => `
    <div class="skill-card" style="transition-delay: ${i * 45}ms">
      <i class="${s.icon}" style="color: ${s.color}"></i>
      <span>${s.name}</span>
    </div>
  `
  )
  .join("");

// 4. Services Data (10 cards matching reference grid)
const services = [
  { title: "Full-Stack Web Development", desc: "Building fast, scalable apps using React, Next.js, Node.js & Laravel.", icon: "fa-solid fa-code", color: "#ff6a00" },
  { title: "Front-End UI/UX Crafting", desc: "Pixel-perfect, animated UIs using Tailwind, GSAP & Framer Motion.", icon: "fa-solid fa-paintbrush", color: "#f472b6" },
  { title: "Back-End & API Architecture", desc: "Secure, optimized REST APIs using Node.js & Laravel.", icon: "fa-solid fa-server", color: "#60a5fa" },
  { title: "Database Optimization", desc: "Relational & NoSQL DB design, indexing & performance tuning.", icon: "fa-solid fa-database", color: "#4ade80" },
  { title: "Performance & SEO", desc: "Core Web Vitals, caching, and full SEO optimization.", icon: "fa-solid fa-rocket", color: "#facc15" },
  { title: "Maintenance & Support", desc: "Bug fixes, refactoring, and long-term project support.", icon: "fa-solid fa-wrench", color: "#22d3ee" },
  { title: "System Development", desc: "Building scalable web-based systems tailored to real business needs.", icon: "fa-solid fa-cubes", color: "#a78bfa" },
  { title: "AI Integration", desc: "Integrating AI-powered features into modern web applications and business systems.", icon: "fa-solid fa-brain", color: "#c084fc" },
  { title: "CRM Systems", desc: "Building customer management systems to organize data, sales and business operations.", icon: "fa-solid fa-users-gear", color: "#38bdf8" },
  { title: "Automation & Workflows", desc: "Automating repetitive business processes to improve efficiency and reduce manual work.", icon: "fa-solid fa-robot", color: "#34d399" }
];

const servicesGrid = document.getElementById("servicesGrid");
servicesGrid.innerHTML = services
  .map(
    (sv, i) => `
    <div class="service-card" style="transition-delay: ${i * 60}ms">
      <i class="${sv.icon}" style="color: ${sv.color}"></i>
      <h3>${sv.title}</h3>
      <p>${sv.desc}</p>
    </div>
  `
  )
  .join("");

// 5. Projects Data (8 cards matching reference grid)
const projects = [
  {
    title: "square up",
    desc: "A sleek, modern digital agency website built with React, Vite, and Tailwind CSS to showcase services, portfolio items, and company information.",
    badges: ["React", "Tailwind CSS", "gsap", "Vite", "JavaScript"],
    icon: "fa-solid fa-layer-group",
    bg: "linear-gradient(135deg, #2d1608, #ff6a00 180%)",
    live: "#",
    code: "#"
  },
  {
    title: "Quick Chat",
    desc: "A modern and responsive chat application built with React, Vite, and Tailwind CSS demonstrating clean UI architecture for real-time messaging.",
    badges: ["Tailwind CSS", "React", "Vite", "Firebase", "JavaScript"],
    icon: "fa-solid fa-comments",
    bg: "linear-gradient(135deg, #06281e, #10b981 180%)",
    live: "#",
    code: "#"
  },
  {
    title: "wedding-invitation",
    desc: "A beautifully designed and responsive wedding invitation web page featuring elegant typography, subtle animation effects, and smooth transitions.",
    badges: ["HTML", "CSS", "JavaScript", "gsap"],
    icon: "fa-solid fa-heart",
    bg: "linear-gradient(135deg, #2e0f1c, #f43f5e 180%)",
    live: "#",
    code: "#"
  },
  {
    title: "taskfyer",
    desc: "A full-stack task management web application built with React on the front-end and Laravel on the back-end with user authentication and CRUD.",
    badges: ["React", "Laravel", "Redux", "Tailwind CSS", "PHP"],
    icon: "fa-solid fa-list-check",
    bg: "linear-gradient(135deg, #0c1d36, #3b82f6 180%)",
    live: "#",
    code: "#"
  },
  {
    title: "E-Commerce Web App",
    desc: "A fully responsive e-commerce web application built with React, Bootstrap, and Framer Motion with cart, wishlist, filtering, and auth flow.",
    badges: ["React", "Bootstrap", "JavaScript", "Framer Motion", "CSS"],
    icon: "fa-solid fa-bag-shopping",
    bg: "linear-gradient(135deg, #221036, #a855f7 180%)",
    live: "#",
    code: "#"
  },
  {
    title: "Calculator",
    desc: "A sleek and responsive web-based calculator built using HTML, CSS, and JavaScript for basic arithmetic operations with live display updates.",
    badges: ["HTML", "CSS", "JavaScript"],
    icon: "fa-solid fa-calculator",
    bg: "linear-gradient(135deg, #1b1b22, #71717a 180%)",
    live: "#",
    code: "#"
  },
  {
    title: "Solar Panel Page Animation",
    desc: "An interactive landing page that visually presents a solar panel system with smooth animations and fluid motion effects.",
    badges: ["HTML", "CSS", "JavaScript"],
    icon: "fa-solid fa-solar-panel",
    bg: "linear-gradient(135deg, #2d2106, #f59e0b 180%)",
    live: "#",
    code: "#"
  },
  {
    title: "Viva Dicor Landing Page",
    desc: "A modern and responsive website for an interior and exterior design company featuring smooth animations, counters, and a fixed navbar.",
    badges: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    icon: "fa-solid fa-couch",
    bg: "linear-gradient(135deg, #0b2630, #06b6d4 180%)",
    live: "#",
    code: "#"
  }
];

const projectsGrid = document.getElementById("projectsGrid");
projectsGrid.innerHTML = projects
  .map(
    (p, i) => `
    <article class="project-card" style="transition-delay: ${i * 70}ms">
      <div class="project-preview" style="background: ${p.bg}">
        <i class="${p.icon}"></i>
      </div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.desc.slice(0, 96)}...</p>
        <div class="project-badges">
          ${p.badges.map((b) => `<span class="badge">${b}</span>`).join("")}
        </div>
        <div class="project-foot">
          <div class="proj-icons">
            <a href="${p.live}" target="_blank" rel="noopener noreferrer" aria-label="Live Site"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            <a href="${p.code}" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
          </div>
          <button type="button" class="read-more-btn" data-index="${i}">Read More &nearr;</button>
        </div>
      </div>
    </article>
  `
  )
  .join("");

// Project Modal
const modal = document.getElementById("projectModal");
projectsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".read-more-btn");
  if (!btn) return;
  const p = projects[Number(btn.dataset.index)];
  document.getElementById("modalBanner").style.background = p.bg;
  document.getElementById("modalBanner").innerHTML = `<i class="${p.icon}"></i>`;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalDesc").textContent = p.desc;
  document.getElementById("modalBadges").innerHTML = p.badges
    .map((b) => `<span class="badge">${b}</span>`)
    .join("");
  document.getElementById("modalLive").href = p.live;
  document.getElementById("modalCode").href = p.code;
  modal.hidden = false;
});
document.getElementById("closeModal").addEventListener("click", () => (modal.hidden = true));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.hidden = true;
});

// 6. Scroll Reveal Observer (Blur-to-Sharp, Skills, Services, Projects)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document
  .querySelectorAll(".reveal-blur, .skill-card, .service-card, .project-card")
  .forEach((el) => observer.observe(el));

// 7. Floating Scroll Progress Orb & Active Nav Link
const scrollOrb = document.getElementById("scrollOrb");
const orbProgress = document.getElementById("orbProgress");
const circumference = 2 * Math.PI * 26;

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? scrollTop / docHeight : 0;

  scrollOrb.classList.toggle("visible", scrollTop > 220);
  orbProgress.style.strokeDashoffset = circumference * (1 - progress);

  // Highlight active section in navbar
  document.querySelectorAll("section[id]").forEach((sec) => {
    const top = sec.offsetTop - 160;
    const bottom = top + sec.offsetHeight;
    if (scrollTop >= top && scrollTop < bottom) {
      document.querySelectorAll(".nav-links a").forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${sec.id}`);
      });
    }
  });
});

scrollOrb.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 8. Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

// 9. Language Toggle (EN / AR)
const translations = {
  en: {
    navHome: "Home",
    navAbout: "About",
    navServices: "Services",
    navProjects: "Projects",
    navSkills: "Skills",
    heroHi: "Hi I am",
    hireMe: "Hire Me",
    downloadCv: "Download CV",
    aboutTitle: "About Me",
    aboutP1:
      "I am a Front-End Developer specialized in React.js, Next.js and modern web technologies, passionate about creating high-performance, scalable and visually engaging web applications.",
    aboutP2:
      "Combining strong technical skills with analytical thinking, adaptability, and effective communication, I bring clarity and momentum to every team and environment.",
    aboutP3:
      "My focus is building intuitive user experiences, writing clean maintainable code and continuously improving my skills to deliver modern digital solutions with real business value.",
    hl1: "Modern Front-End Development",
    hl2: "Mobile First Design Approach",
    hl3: "Arabic • English",
    hl4: "Open For Opportunities",
    skillsTitle: "My Skills",
    servicesTitle: "Services",
    projectsTitle: "My projects",
    certsTitle: "Certificates",
    contactTitle: "Let's Work Together",
    contactSub:
      "Have a project in mind or want to discuss an opportunity? Feel free to reach out through any of the platforms below."
  },
  ar: {
    navHome: "الرئيسية",
    navAbout: "نبذة عني",
    navServices: "الخدمات",
    navProjects: "المشاريع",
    navSkills: "المهارات",
    heroHi: "أهلاً، أنا",
    hireMe: "وظّفني",
    downloadCv: "تحميل السيرة الذاتية",
    aboutTitle: "نبذة عني",
    aboutP1:
      "مطور واجهات أمامية متخصص في React.js و Next.js وتقنيات الويب الحديثة، شغوف ببناء تطبيقات عالية الأداء وقابلة للتوسع وجذابة بصرياً.",
    aboutP2:
      "أجمع بين المهارات التقنية القوية والتفكير التحليلي والمرونة والتواصل الفعّال لإنجاز العمل بأعلى جودة.",
    aboutP3:
      "أركز على بناء تجارب مستخدم سلسة وكتابة كود نظيف قابل للصيانة وتقديم حلول رقمية تحقق قيمة حقيقية.",
    hl1: "تطوير واجهات أمامية حديثة",
    hl2: "تصميم متجاوب Mobile-First",
    hl3: "العربية • الإنجليزية",
    hl4: "متاح لفرص العمل",
    skillsTitle: "مهاراتي",
    servicesTitle: "الخدمات",
    projectsTitle: "مشاريعي",
    certsTitle: "الشهادات",
    contactTitle: "لنعمل معاً",
    contactSub:
      "هل لديك مشروع أو فرصة عمل؟ تواصل معي مباشرة عبر أي من المنصات بالأسفل."
  }
};

let currentLang = "en";
const langToggle = document.getElementById("langToggle");
const langLabel = document.getElementById("langLabel");

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  langLabel.textContent = currentLang.toUpperCase();
  const dict = translations[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
});

// 10. Starter Download CV Action
document.getElementById("downloadCvBtn").addEventListener("click", () => {
  const cvText = "Your Name — Full-Stack Engineer\nReplace this button action with a link to your real PDF resume (e.g., <a href='cv.pdf' download>).";
  const blob = new Blob([cvText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "CV.txt";
  a.click();
  URL.revokeObjectURL(url);
});
