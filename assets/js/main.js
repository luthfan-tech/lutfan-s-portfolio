// --- 1. Data Definitions ---

const projects = [
  {
    name: "NEXUS.FEED // Modern News Aggregator",
    description:
      "A modern news dashboard with a dual data pipeline using NewsAPI and RSS fallback. Includes glassmorphism UI, cross-tab bookmark sync, and localStorage persistence.",
    tech: ["HTML/CSS/JS", "NewsAPI", "localStorage"],
    status: "V1",
    github: "https://github.com/luthfan-tech",
  },
  {
    name: "SkillPro — Learning Management System",
    description:
      "A role-based LMS with student/instructor portals, curriculum builder, quiz engine, verifiable certificates, and an AI doubt solver.",
    tech: ["Full-Stack", "AI", "Databases"],
    status: "MVP",
    github: "https://github.com/luthfan-tech",
  },
  {
    name: "Atmosphere Weather App",
    description:
      "Live city search, 5-day forecast, dynamic accent tones based on weather, in-memory caching, and responsive Bento UI.",
    tech: ["API Integration", "JS", "Tailwind CSS"],
    status: "v1",
    github: "https://github.com/luthfan-tech",
  },
  {
    name: "Personal Finance Tracker",
    description:
      "Finance dashboard with income/expense overviews, ApexCharts donut graphs, smart search, and SQLite storage.",
    tech: ["Python", "SQLite", "ApexCharts"],
    status: "v1",
    github: "https://github.com/luthfan-tech",
  },
  {
    name: "NeuralDigest — Intelligence Suite",
    description:
      "An AI summarizer powered by Groq, with length/format controls, secure authentication, and SQLite history.",
    tech: ["Python", "Groq AI", "SQLite"],
    status: "v1.0",
    github: "https://github.com/luthfan-tech",
  },
  {
    name: "ApexPulse — Analytics Dashboard",
    description:
      "Full-stack dashboard with real-time KPIs, filterable telemetry, dynamic charting, and custom transaction logging.",
    tech: ["Full-Stack", "Data Viz", "Auth"],
    status: "In progress",
    github: "https://github.com/luthfan-tech",
  },
  {
    name: "ShopHub — E-Commerce Platform",
    description:
      "FastAPI + SQLAlchemy async platform with storefront, seller portal, cart, order management, and JWT auth.",
    tech: ["FastAPI", "SQLAlchemy", "JWT"],
    status: "MVP",
    github: "https://github.com/luthfan-tech",
  },
  {
    name: "Realtime Chat App",
    description:
      "Developer social platform with global directory, secure chat rooms, restricted DM, and mobile-native tools.",
    tech: ["WebSockets", "Full-Stack", "UI/UX"],
    status: "MVP",
    github: "https://github.com/luthfan-tech",
  },
];

const blogs = [
  {
    id: "python-journey",
    title: "My Python learning journey",
    date: "July 2026",
    readTime: "2 min read",
    tag: "Learning & Python",
    preview:
      "I started learning Python seriously after I passed 12th grade. Self-learning taught me more than I expected...",
    paragraphs: [
      "I started learning Python seriously after I passed 12th grade. We had already been taught Python in college, but at that time I honestly did not pay much attention to it. It felt confusing, and a lot of things did not make sense to me. But after I started learning on my own, everything slowly became easier to understand.",
      "When I began studying Python by myself, I realized that learning at my own pace made a huge difference. I could pause, repeat, experiment, and actually understand what each line of code was doing. That freedom made the subject feel much more practical and less intimidating. Now I can say that Python is one of the languages I am genuinely comfortable with.",
      "So far, I have completed the core Python concepts, and next I want to move deeper into Object-Oriented Programming, NumPy, Pandas, TensorFlow, and other useful libraries and frameworks. I want to understand not just the syntax, but also where and how to apply Python in real projects.",
      "I use Python in web development, backend systems, automation, and even model training. What I like most about Python is how flexible it is. It can be used in so many different areas, and that makes it a very powerful language to learn early.",
      "I want to learn where to implement my Python knowledge in practical ways, especially in areas that are both technical and useful. This journey is still going on, but I can already say that learning Python by myself has taught me more than I expected.",
    ],
  },
  {
    id: "building-while-learning",
    title: "Building projects while learning",
    date: "July 2026",
    readTime: "2 min read",
    tag: "Philosophy & Build",
    preview:
      "I've realized that one of the best ways to learn as a developer is not just by watching tutorials, but by actually building things...",
    paragraphs: [
      "I've realized that one of the best ways to learn as a developer is not just by watching tutorials, but by actually building things. For me, learning and building have become the same process. Every project I create teaches me something new, whether it is about logic, UI design, backend flow, database handling, or how to make an app feel smooth and usable.",
      "When I started building projects, I didn't always know how everything would come together. Some parts felt confusing at first, especially when I had to connect different features or fix bugs that I didn't understand immediately. But that is exactly what made the process valuable. Each project pushed me to think deeper, search better, and understand how real applications are structured.",
      "I like building projects because they force me to use what I learn in a practical way. A concept becomes much clearer when I use it in a real app instead of just reading about it. That is also why I keep uploading my work to GitHub. It helps me track my progress and keeps me consistent.",
      "Right now, I am still learning, but I am not waiting to 'be ready' before building. I believe every project, even the small ones, adds something important to my journey. They show me how far I've come, and they also show me what I need to improve next.",
      "For me, building while learning is the best way to grow.",
    ],
  },
  {
    id: "movies-and-coding",
    title: "Movies, creativity, and coding mindset",
    date: "July 2026",
    readTime: "2 min read",
    tag: "Cinema & Mindset",
    preview:
      "I've always been a big cinephile, and over time I've realized that watching films has influenced the way I think about software...",
    paragraphs: [
      "I've always been a big cinephile, and over time I've realized that watching films has influenced the way I think about creativity, detail, and storytelling. Movies train you to notice things like pacing, visuals, mood, structure, and how small details can completely change the experience. In a strange way, that mindset also helps me in coding.",
      "When I work on a project, I don't just think about whether it works. I also think about how it feels. Is the UI smooth? Does the flow make sense? Does the app feel enjoyable to use? That kind of thinking is similar to how I watch films. A movie is not just about the plot, and a project is not just about the code. Presentation matters too.",
      "Cinema also teaches patience. Some films take time to build momentum, and that reminds me that learning tech works the same way. You don't become strong in one day. You improve through repeated effort, mistakes, and small wins. That mindset helps me stay consistent when I'm learning something difficult or debugging a project that refuses to work.",
      "Creativity is important in tech because solving problems often needs more than just logic. You need imagination to design better layouts, think of better user flows, and build something that feels useful. For me, movies are not just entertainment — they are part of how I stay inspired and creative while building software.",
    ],
  },
];

// --- 2. Render Projects & Blogs ---

const projectsContainer = document.getElementById("projects-container");
if (projectsContainer) {
  projectsContainer.innerHTML = "";
  projects.forEach((project) => {
    const techStack = project.tech
      .map(
        (t) =>
          `<span class="text-xs font-mono text-slate-300 bg-white/[0.04] border border-white/[0.06] px-2.5 py-1 rounded-md">${t}</span>`,
      )
      .join("");

    const card = `
      <div class="glass-card project-card p-6 rounded-2xl group cursor-default">
        <div>
          <div class="flex justify-between items-start mb-4">
            <span class="text-xs font-mono font-medium tracking-wider text-brand-mint uppercase bg-brand-mint/10 border border-brand-mint/20 px-2.5 py-1 rounded-md">${project.status}</span>
            <a
              href="${project.github}"
              target="_blank"
              rel="noopener noreferrer"
              class="text-slate-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5"
              aria-label="GitHub Repository"
            >
              <i class="ph ph-arrow-up-right text-xl"></i>
            </a>
          </div>
          <h3 class="text-xl font-display font-bold text-white mb-2 group-hover:text-brand-indigo transition-colors">${project.name}</h3>
          <p class="text-sm text-slate-400 mb-6 leading-relaxed">${project.description}</p>
        </div>
        <div class="flex flex-wrap gap-2 mt-auto">
          ${techStack}
        </div>
      </div>
    `;
    projectsContainer.innerHTML += card;
  });
}

const blogContainer = document.getElementById("blog-container");
if (blogContainer) {
  blogContainer.innerHTML = "";
  blogs.forEach((blog, index) => {
    const card = `
      <div onclick="openBlogModal(${index})" class="glass-card p-6 rounded-2xl flex flex-col justify-between group cursor-pointer transition-all">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="text-xs font-mono font-medium text-brand-indigo bg-brand-indigo/10 border border-brand-indigo/20 px-2.5 py-0.5 rounded-full">${blog.tag}</span>
            <span class="text-xs text-slate-500 font-mono">${blog.readTime}</span>
          </div>
          <h3 class="text-xl font-display font-bold text-white group-hover:text-brand-indigo transition-colors mb-3">${blog.title}</h3>
          <p class="text-sm text-slate-400 line-clamp-3 leading-relaxed mb-4">${blog.preview}</p>
        </div>
        <div class="mt-4 pt-4 border-t border-white/[0.06] flex justify-between items-center text-sm text-slate-400">
          <span class="text-xs text-slate-500 font-mono">${blog.date}</span>
          <span class="text-xs font-medium text-brand-mint flex items-center gap-1 group-hover:underline">
            Read post <i class="ph ph-arrow-right group-hover:translate-x-1 transition-transform"></i>
          </span>
        </div>
      </div>
    `;
    blogContainer.innerHTML += card;
  });
}

// --- 3. Interactive Blog Modal Reader ---

document.body.insertAdjacentHTML(
  "beforeend",
  `
  <div id="blog-modal" class="fixed inset-0 z-[100] hidden bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-6 transition-opacity duration-300 opacity-0">
    <div id="blog-modal-dialog" class="glass-card max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-2xl p-6 md:p-8 relative border border-white/10 bg-brand-surface/95 shadow-2xl transition-transform duration-300 scale-95">
      <button onclick="closeBlogModal()" class="absolute top-6 right-6 text-slate-400 hover:text-white text-2xl transition-colors" aria-label="Close modal">
        <i class="ph ph-x"></i>
      </button>
      <div id="modal-tag" class="inline-block text-xs font-mono font-medium text-brand-indigo bg-brand-indigo/10 border border-brand-indigo/20 px-3 py-1 rounded-full mb-4"></div>
      <h2 id="modal-title" class="text-2xl md:text-3xl font-display font-bold text-white mb-2"></h2>
      <div class="flex items-center gap-4 text-xs font-mono text-slate-400 mb-6 pb-4 border-b border-white/10">
        <span id="modal-date"></span>
        <span>&bull;</span>
        <span id="modal-readtime"></span>
      </div>
      <div id="modal-content" class="space-y-4 text-slate-300 text-base leading-relaxed"></div>
    </div>
  </div>
`,
);

function openBlogModal(index) {
  const blog = blogs[index];
  if (!blog) return;

  document.getElementById("modal-tag").innerText = blog.tag;
  document.getElementById("modal-title").innerText = blog.title;
  document.getElementById("modal-date").innerText = blog.date;
  document.getElementById("modal-readtime").innerText = blog.readTime;

  const contentBox = document.getElementById("modal-content");
  contentBox.innerHTML = blog.paragraphs.map((p) => `<p>${p}</p>`).join("");

  const modal = document.getElementById("blog-modal");
  const dialog = document.getElementById("blog-modal-dialog");
  modal.classList.remove("hidden");
  setTimeout(() => {
    modal.classList.remove("opacity-0");
    if (dialog) dialog.classList.remove("scale-95");
  }, 10);
  document.body.style.overflow = "hidden";
}

function closeBlogModal() {
  const modal = document.getElementById("blog-modal");
  const dialog = document.getElementById("blog-modal-dialog");
  if (!modal || modal.classList.contains("hidden")) return;

  modal.classList.add("opacity-0");
  if (dialog) dialog.classList.add("scale-95");
  setTimeout(() => {
    modal.classList.add("hidden");
    document.body.style.overflow = "auto";
  }, 300);
}

document.addEventListener("click", (e) => {
  const modal = document.getElementById("blog-modal");
  if (e.target === modal) {
    closeBlogModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeBlogModal();
  }
});

// --- 4. Scroll Reveal, Progress Bar & Navbar State ---

const revealElements = document.querySelectorAll(".reveal");
const revealOnScroll = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
);
revealElements.forEach((el) => revealOnScroll.observe(el));

const navbar = document.getElementById("navbar");
const scrollProgress = document.getElementById("scroll-progress");

window.addEventListener(
  "scroll",
  () => {
    const scrollTop = window.scrollY;
    if (navbar) {
      navbar.classList.toggle("scrolled", scrollTop > 20);
    }
    if (scrollProgress) {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  },
  { passive: true },
);

// --- 5. Card Cursor Spotlight ---

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (!prefersReducedMotion) {
  document.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });
}

// --- 6. Mobile Navigation Menu ---

const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-link");
let menuOpen = false;

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    menuOpen = !menuOpen;
    if (menuOpen) {
      mobileMenu.classList.remove("translate-x-full");
      mobileMenuBtn.innerHTML = '<i class="ph ph-x"></i>';
    } else {
      mobileMenu.classList.add("translate-x-full");
      mobileMenuBtn.innerHTML = '<i class="ph ph-list"></i>';
    }
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("translate-x-full");
      mobileMenuBtn.innerHTML = '<i class="ph ph-list"></i>';
      menuOpen = false;
    });
  });
}
