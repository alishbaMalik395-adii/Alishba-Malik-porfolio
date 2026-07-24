import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Menu,
  X,
  ArrowUp,
  Code2,
  Smartphone,
  Database,
  Layers,
  Terminal,
  Sparkles,
  ArrowRight,
  MapPin,
} from "lucide-react";

/* =========================================================
   DATA
========================================================= */

const PROFILE = {
  name: "Alishba Malik",
  role: "React Full-Stack Developer",
  location: "Pakistan",
  github: "https://github.com/alishbaMalik395-adii",
  githubHandle: "alishbaMalik395-adii",
  linkedin: "https://www.linkedin.com/in/alishba-malik-b6b916395",
  email: "alishbalatiff395@gmail.com",
  photo: "data:image/jpeg;base64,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",
};

const ROLES = [
  "Building scalable web apps.",
  "Crafting mobile experiences.",
  "Engineering full-stack products.",
  "Turning ideas into clean code.",
];

const SKILLS = [
  { name: "React JS", level: 92, icon: Code2, group: "Frontend" },
  { name: "JavaScript", level: 90, icon: Code2, group: "Frontend" },
  { name: "HTML5", level: 95, icon: Layers, group: "Frontend" },
  { name: "CSS3", level: 93, icon: Layers, group: "Frontend" },
  { name: "Tailwind CSS", level: 88, icon: Sparkles, group: "Frontend" },
  { name: "Bootstrap", level: 85, icon: Layers, group: "Frontend" },
  { name: "Node JS", level: 85, icon: Terminal, group: "Backend" },
  { name: "MySQL", level: 82, icon: Database, group: "Backend" },
  { name: "React Native", level: 80, icon: Smartphone, group: "Mobile" },
];

const PROJECTS = [
  {
    title: "EduFleet — Final Year Project",
    desc: "A full-stack education management platform built end-to-end — covering the client app, backend services and admin tooling for running an institution digitally.",
    tags: ["React", "Node.js", "MySQL", "Full-Stack"],
    repo: "Edufleet-FYP",
    url: "https://github.com/alishbaMalik395-adii/Edufleet-FYP",
    featured: true,
  },
  {
    title: "EduFleet Admin Portal",
    desc: "The administrative dashboard for EduFleet — manages records, monitoring and controls for the platform's operators.",
    tags: ["JavaScript", "React", "Dashboard"],
    repo: "edufleet-admin-portal",
    url: "https://github.com/alishbaMalik395-adii/edufleet-admin-portal",
    featured: false,
  },
  {
    title: "EduFleet Backend API",
    desc: "REST API and server-side logic powering the EduFleet ecosystem — authentication, data models and business logic.",
    tags: ["Node.js", "API", "MySQL"],
    repo: "edufleet-backend",
    url: "https://github.com/alishbaMalik395-adii/edufleet-backend",
    featured: false,
  },
  {
    title: "Catchhub Landing Page",
    desc: "A polished, responsive product landing page focused on clean layout, typography and CSS-driven visual detail.",
    tags: ["HTML", "CSS", "Responsive"],
    repo: "Catchhub-Landing-Page",
    url: "https://github.com/alishbaMalik395-adii/Catchhub-Landing-Page",
    featured: false,
  },
  {
    title: "Semantic Layout Practice",
    desc: "A structured exercise in accessible, semantic HTML layout — building solid markup foundations for real-world UI.",
    tags: ["HTML", "Semantic", "Accessibility"],
    repo: "html-semantic-layout-task",
    url: "https://github.com/alishbaMalik395-adii/html-semantic-layout-task",
    featured: false,
  },
  {
    title: "Sandeela Studio",
    desc: "A creative studio website designed and built with a strong visual identity — smooth layout, custom sections and brand-focused presentation.",
    tags: ["React", "CSS", "UI Design"],
    repo: "Sandeela-Studio",
    url: "https://github.com/alishbaMalik395-adii/Sandeela-Studio",
    featured: false,
  },
  {
    title: "Sheraz Sandeela — Portfolio",
    desc: "A personal portfolio website built for Sheraz Sandeela, showcasing his work and profile through a clean, modern interface.",
    tags: ["React", "Portfolio", "Responsive"],
    repo: "Sheraz-Sandeela-Portfolio",
    url: "https://github.com/alishbaMalik395-adii/Sheraz-Sandeela-Portfolio",
    featured: false,
  },
];

const STATS = [
  { label: "GitHub Repositories", value: 10, suffix: "+" },
  { label: "Core Technologies", value: 9, suffix: "" },
  { label: "Projects Shipped", value: 5, suffix: "+" },
];

/* =========================================================
   HOOKS
========================================================= */

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function useTypewriter(words, speed = 55, pause = 1400) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = setTimeout(() => {
        setText((t) =>
          deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
        );
      }, deleting ? speed / 2 : speed);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

function useCountUp(target, active, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = null;
    let raf;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
      else setValue(target);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return value;
}

/* =========================================================
   SMALL COMPONENTS
========================================================= */

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function StatCounter({ stat, active }) {
  const val = useCountUp(stat.value, active);
  return (
    <div className="stat-card">
      <div className="stat-number">
        {val}
        <span className="stat-suffix">{stat.suffix}</span>
      </div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40 });
  const heroRef = useRef(null);
  const sceneRef = useRef(null);
  const canvasRef = useRef(null);
  const typed = useTypewriter(ROLES);
  const [statsRef, statsVisible] = useReveal();
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = ["home", "about", "skills", "projects", "contact"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.4, rootMargin: "-80px 0px -40% 0px" }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o && o.disconnect());
  }, []);

  useEffect(() => {
    let raf;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const px = (e.clientX / window.innerWidth - 0.5) * 2;
        const py = (e.clientY / window.innerHeight - 0.5) * 2;
        const el = sceneRef.current;
        if (el) {
          el.style.setProperty("--px", px.toFixed(3));
          el.style.setProperty("--py", py.toFixed(3));
        }
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width, height, dpr;
    let particles = [];
    let mouse = { x: -9999, y: -9999 };
    let rafId;

    const COLORS = ["139,92,246", "34,211,238", "244,114,182"];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(36, Math.min(80, Math.floor((width * height) / 22000)));
      particles = Array.from({ length: count }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 1,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const LINK_DIST = 130;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const dxm = p.x - mouse.x;
        const dym = p.y - mouse.y;
        const distM = Math.hypot(dxm, dym);
        if (distM < 120) {
          const force = (120 - distM) / 120;
          p.x += (dxm / (distM || 1)) * force * 1.2;
          p.y += (dym / (distM || 1)) * force * 1.2;
        }
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK_DIST) {
            ctx.strokeStyle = `rgba(139,92,246,${(1 - dist / LINK_DIST) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(${p.c},0.75)`;
        ctx.shadowColor = `rgba(${p.c},0.9)`;
        ctx.shadowBlur = 6;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      rafId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    if (!reduceMotion) {
      draw();
    } else {
      draw();
      cancelAnimationFrame(rafId);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      setScrollProgress(scrolled || 0);
      setShowTop(h.scrollTop > 600);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleHeroMove = useCallback((e) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const NAV_LINKS = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="pf-root">
      <style>{CSS}</style>

      {/* ================= AURORA + CONSTELLATION BACKGROUND ================= */}
      <div className="scene3d" ref={sceneRef} aria-hidden="true">
        <div className="aurora aurora-1" />
        <div className="aurora aurora-2" />
        <div className="aurora aurora-3" />
        <div className="aurora aurora-4" />
        <canvas ref={canvasRef} className="constellation-canvas" />
        <div className="noise-overlay" />
        <div className="scene3d-vignette" />
      </div>

      {/* progress bar */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* ================= NAVBAR ================= */}
      <header className="navbar">
        <div className="nav-inner">
          <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); scrollTo("home"); }}>
            <span className="logo-mark">AM</span>
            <span className="logo-dot">.</span>
          </a>

          <nav className="nav-links">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                className={`nav-link ${activeSection === l.id ? "active" : ""}`}
                onClick={() => scrollTo(l.id)}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <button className="cta-btn small" onClick={() => scrollTo("contact")}>
              Hire Me
            </button>
          </div>

          <button className="hamburger" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          {NAV_LINKS.map((l) => (
            <button key={l.id} className="mobile-link" onClick={() => scrollTo(l.id)}>
              {l.label}
            </button>
          ))}
          <div className="mobile-socials">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="icon-btn">
              <Github size={18} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="icon-btn">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${PROFILE.email}`} className="icon-btn">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section
        id="home"
        className="hero"
        ref={heroRef}
        onMouseMove={handleHeroMove}
        style={{ "--mx": `${spotlight.x}%`, "--my": `${spotlight.y}%` }}
      >
        <div className="hero-bg">
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div className="blob blob-3" />
          <div className="grid-overlay" />
          <div className="spotlight" />
        </div>

        <div className="hero-inner">
          <div className="hero-text">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-dot" /> {PROFILE.role.toUpperCase()}
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="hero-title">
                Hi, I'm <span className="gradient-text">{PROFILE.name}</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <div className="typewriter-line">
                <span className="typewriter-text">{typed}</span>
                <span className="cursor" />
              </div>
            </Reveal>

            <Reveal delay={220}>
              <p className="hero-desc">
                I design and build complete digital products — from pixel-perfect
                interfaces in React to the APIs and databases running behind them.
                Currently crafting web &amp; mobile experiences with the React ecosystem
    
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="hero-actions">
                <button className="cta-btn" onClick={() => scrollTo("projects")}>
                  View Projects <ArrowRight size={16} />
                </button>
                <button className="ghost-btn" onClick={() => scrollTo("contact")}>
                  Let's Talk
                </button>
              </div>
            </Reveal>

            <Reveal delay={360}>
              <div className="hero-socials">
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="social-pill">
                  <Github size={16} /> GitHub
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="social-pill">
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a href={`mailto:${PROFILE.email}`} className="social-pill">
                  <Mail size={16} /> Email
                </a>
              </div>
            </Reveal>
          </div>

          <div className="hero-visual">
            <Reveal delay={200}>
              <div className="portrait-wrap">
                <div className="portrait-ring" />
                <div className="portrait-ring ring-2" />
                <div className="portrait-glow" />
                <div className="portrait-frame">
                  <img src={PROFILE.photo} alt={PROFILE.name} className="portrait-img" />
                </div>

                <div className="orbit-badge badge-1">
                  <Code2 size={16} /> React
                </div>
                <div className="orbit-badge badge-2">
                  <Terminal size={16} /> Node
                </div>
                <div className="orbit-badge badge-3">
                  <Database size={16} /> MySQL
                </div>

                <div className="terminal-card">
                  <div className="terminal-dots">
                    <span /> <span /> <span />
                  </div>
                  <pre className="terminal-code">
{`const developer = {
  name: "Alishba Malik",
  role: "Full-Stack Dev",
  stack: ["React", "Node",
          "MySQL"],
  available: true
};`}
                  </pre>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="section">
        <div className="section-inner about-grid">
          <Reveal className="about-visual">
            <div
              className="about-photo-frame"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width - 0.5;
                const py = (e.clientY - r.top) / r.height - 0.5;
                e.currentTarget.style.setProperty("--rx", `${py * -10}deg`);
                e.currentTarget.style.setProperty("--ry", `${px * 10}deg`);
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.setProperty("--rx", `0deg`);
                e.currentTarget.style.setProperty("--ry", `0deg`);
              }}
            >
              <div className="about-photo-shine" />
              <img src={PROFILE.photo} alt={PROFILE.name} />
              <div className="about-photo-tag">
                <MapPin size={14} /> {PROFILE.location}
              </div>
            </div>
          </Reveal>

          <div className="about-content">
            <Reveal>
              <span className="section-eyebrow">About Me</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="section-title">
                Turning <span className="gradient-text">ideas</span> into
                real, working products.
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="about-text">
                I'm a React full-stack developer who enjoys owning a feature from
                interface to database. On the frontend I build fast, responsive
                UIs with React, Tailwind and Bootstrap. On the backend I work with
                Node.js and MySQL to design clean APIs and data models — and I
                extend the same product thinking to mobile with React Native.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="about-text">
                I care about writing code that's easy to read, interfaces that
                feel effortless, and shipping things that actually solve a
                problem — not just look good in a demo.
              </p>
            </Reveal>

            <div className="stats-row" ref={statsRef}>
              {STATS.map((s) => (
                <StatCounter key={s.label} stat={s} active={statsVisible} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="section section-alt">
        <div className="section-inner">
          <Reveal className="section-head">
            <span className="section-eyebrow">What I Work With</span>
            <h2 className="section-title">
              My <span className="gradient-text">Tech Stack</span>
            </h2>
          </Reveal>

          <div className="skills-grid">
            {SKILLS.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <Reveal key={skill.name} delay={i * 60}>
                  <div className="skill-card">
                    <div className="skill-top">
                      <span className="skill-icon">
                        <Icon size={18} />
                      </span>
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <div
                        className="skill-bar-fill"
                        style={{ "--target": `${skill.level}%` }}
                      />
                    </div>
                    <span className="skill-group">{skill.group}</span>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="section">
        <div className="section-inner">
          <Reveal className="section-head">
            <span className="section-eyebrow">My Work</span>
            <h2 className="section-title">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="section-sub">
              A selection of projects from my{" "}
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-link">
                GitHub
              </a>{" "}
              — real code, real repos.
            </p>
          </Reveal>

          <div className="projects-grid">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.repo} delay={i * 80} className={p.featured ? "span-2" : ""}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`project-card ${p.featured ? "featured" : ""}`}
                  onMouseMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    const px = (e.clientX - r.left) / r.width - 0.5;
                    const py = (e.clientY - r.top) / r.height - 0.5;
                    e.currentTarget.style.setProperty("--rx", `${py * -6}deg`);
                    e.currentTarget.style.setProperty("--ry", `${px * 6}deg`);
                    e.currentTarget.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
                    e.currentTarget.style.setProperty("--my", `${(py + 0.5) * 100}%`);
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.setProperty("--rx", `0deg`);
                    e.currentTarget.style.setProperty("--ry", `0deg`);
                  }}
                >
                  <div className="project-card-glow" />
                  <div className="project-top">
                    <span className="project-icon">
                      <Github size={18} />
                    </span>
                    <ExternalLink size={16} className="project-ext" />
                  </div>
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-desc">{p.desc}</p>
                  <div className="project-tags">
                    {p.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="project-repo">/{p.repo}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="section section-alt">
        <div className="section-inner">
          <Reveal className="contact-card">
            <div className="contact-glow" />
            <span className="section-eyebrow center">Get In Touch</span>
            <h2 className="section-title center">
              Let's build something <span className="gradient-text">great</span> together.
            </h2>
            <p className="section-sub center">
              Open to freelance work, collaborations and full-time roles. My inbox
              is always open.
            </p>
            <div className="contact-actions">
              <a href={`mailto:${PROFILE.email}`} className="cta-btn">
                <Mail size={16} /> {PROFILE.email}
              </a>
            </div>
            <div className="contact-links">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="contact-pill">
                <Github size={18} />
                <span>
                  <strong>GitHub</strong>
                  <small>@{PROFILE.githubHandle}</small>
                </span>
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="contact-pill">
                <Linkedin size={18} />
                <span>
                  <strong>LinkedIn</strong>
                  <small>alishba-malik</small>
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="logo-mark">AM</span>
            <span className="logo-dot">.</span>
            <p>React Full-Stack Developer building clean, fast, useful software.</p>
          </div>

          <div className="footer-links">
            <span className="footer-heading">Navigate</span>
            {NAV_LINKS.map((l) => (
              <button key={l.id} onClick={() => scrollTo(l.id)}>
                {l.label}
              </button>
            ))}
          </div>

          <div className="footer-links">
            <span className="footer-heading">Connect</span>
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              <Github size={15} /> GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={15} /> LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`}>
              <Mail size={15} /> Email
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</span>
          <span>Designed &amp; built with React.</span>
        </div>
      </footer>

      <button
        className={`back-to-top ${showTop ? "show" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>
    </div>
  );
}

/* =========================================================
   CSS
========================================================= */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

.pf-root {
  --bg: #08070d;
  --bg-alt: #0d0c16;
  --surface: rgba(255,255,255,0.045);
  --surface-strong: rgba(255,255,255,0.07);
  --border: rgba(255,255,255,0.09);
  --violet: #8b5cf6;
  --violet-light: #a78bfa;
  --cyan: #22d3ee;
  --pink: #f472b6;
  --text: #f5f3ff;
  --text-muted: #9b96b3;
  --text-dim: #6f6b85;

  background: var(--bg);
  color: var(--text);
  font-family: 'Inter', sans-serif;
  position: relative;
  overflow-x: hidden;
  min-height: 100vh;
  scroll-behavior: smooth;
}

.pf-root * { box-sizing: border-box; }

.pf-root h1, .pf-root h2, .pf-root h3 {
  font-family: 'Sora', sans-serif;
  margin: 0;
}

.gradient-text {
  background: linear-gradient(100deg, var(--violet-light), var(--cyan) 60%, var(--pink));
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: gradientMove 6s ease-in-out infinite;
}
@keyframes gradientMove {
  0%, 100% { background-position: 0% center; }
  50% { background-position: 100% center; }
}

/* ---------- aurora + constellation background ---------- */
.scene3d {
  position: fixed; inset: 0; z-index: 0; overflow: hidden; pointer-events: none;
  background: var(--bg);
}
.aurora {
  position: absolute; border-radius: 50%; filter: blur(80px); mix-blend-mode: screen;
  transition: transform .4s ease-out;
}
.aurora-1 {
  width: 55vw; height: 55vw; top: -20%; left: -12%;
  background: radial-gradient(circle at 30% 30%, rgba(139,92,246,0.55), transparent 65%);
  animation: auroraDrift1 24s ease-in-out infinite;
  transform: translate(calc(var(--px,0) * -18px), calc(var(--py,0) * -14px));
}
.aurora-2 {
  width: 48vw; height: 48vw; top: 30%; right: -16%;
  background: radial-gradient(circle at 60% 40%, rgba(34,211,238,0.45), transparent 65%);
  animation: auroraDrift2 28s ease-in-out infinite;
  transform: translate(calc(var(--px,0) * 22px), calc(var(--py,0) * 16px));
}
.aurora-3 {
  width: 40vw; height: 40vw; bottom: -18%; left: 18%;
  background: radial-gradient(circle at 40% 60%, rgba(244,114,182,0.35), transparent 65%);
  animation: auroraDrift3 20s ease-in-out infinite;
  transform: translate(calc(var(--px,0) * -12px), calc(var(--py,0) * 10px));
}
.aurora-4 {
  width: 30vw; height: 30vw; top: 8%; left: 42%;
  background: radial-gradient(circle at 50% 50%, rgba(167,139,250,0.28), transparent 65%);
  animation: auroraDrift1 32s ease-in-out infinite reverse;
  transform: translate(calc(var(--px,0) * 14px), calc(var(--py,0) * -18px));
}
@keyframes auroraDrift1 {
  0%, 100% { transform: translate(0,0) scale(1) rotate(0deg); }
  33% { transform: translate(6vw,4vw) scale(1.15) rotate(8deg); }
  66% { transform: translate(-4vw,6vw) scale(0.9) rotate(-6deg); }
}
@keyframes auroraDrift2 {
  0%, 100% { transform: translate(0,0) scale(1); }
  50% { transform: translate(-7vw,-5vw) scale(1.2); }
}
@keyframes auroraDrift3 {
  0%, 100% { transform: translate(0,0) scale(1); }
  50% { transform: translate(5vw,-6vw) scale(1.1); }
}

.constellation-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.8; }

.scene3d-vignette {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(ellipse 90% 70% at 50% 35%, transparent 35%, rgba(8,7,13,0.6) 100%);
}


.noise-overlay {
  position: absolute; inset: 0; opacity: 0.035; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

@media (prefers-reduced-motion: reduce) {
  .aurora { animation: none !important; }
}
@media (max-width: 768px) {
  .aurora-4 { display: none; }
  .aurora { filter: blur(60px); }
}

/* ---------- reveal ---------- */
.reveal { opacity: 0; transform: translateY(28px); transition: opacity .7s cubic-bezier(.16,.84,.44,1), transform .7s cubic-bezier(.16,.84,.44,1); }
.reveal-in { opacity: 1; transform: translateY(0); }
@media (prefers-reduced-motion: reduce) {
  .reveal { opacity: 1; transform: none; transition: none; }
}

/* ---------- scroll progress ---------- */
.scroll-progress {
  position: fixed; top: 0; left: 0; height: 3px; z-index: 200;
  background: linear-gradient(90deg, var(--violet), var(--cyan));
  box-shadow: 0 0 10px var(--violet);
  transition: width .1s linear;
}

/* ---------- navbar ---------- */
.navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  backdrop-filter: blur(16px);
  background: rgba(8,7,13,0.72);
  border-bottom: 1px solid var(--border);
}
.nav-inner {
  max-width: 1180px; margin: 0 auto; padding: 14px 24px;
  display: flex; align-items: center; justify-content: space-between; gap: 24px;
}
.logo { display: flex; align-items: baseline; text-decoration: none; font-family: 'Sora'; font-weight: 800; font-size: 20px; color: var(--text); }
.logo-mark { letter-spacing: 1px; }
.logo-dot { color: var(--cyan); font-size: 26px; line-height: 0; margin-left: 2px; }
.nav-links { display: flex; gap: 6px; }
.nav-link {
  background: none; border: none; color: var(--text-muted); font-size: 14.5px; font-weight: 500;
  padding: 8px 14px; border-radius: 999px; cursor: pointer; transition: all .25s ease; font-family: 'Inter';
}
.nav-link:hover { color: var(--text); background: var(--surface); }
.nav-link.active { color: var(--bg); background: linear-gradient(120deg, var(--cyan), var(--violet-light)); font-weight: 600; }
.nav-actions { display: flex; align-items: center; gap: 10px; }
.icon-btn {
  display: flex; align-items: center; justify-content: center; width: 38px; height: 38px;
  border-radius: 50%; border: 1px solid var(--border); color: var(--text-muted);
  transition: all .25s ease; text-decoration: none;
}
.icon-btn:hover { color: var(--bg); background: var(--cyan); border-color: var(--cyan); transform: translateY(-2px); }
.hamburger { display: none; background: none; border: none; color: var(--text); cursor: pointer; }

.cta-btn {
  display: inline-flex; align-items: center; gap: 8px; justify-content: center;
  background: linear-gradient(120deg, var(--violet), #6d28d9);
  color: #fff; font-weight: 600; font-size: 14.5px; border: none; border-radius: 999px;
  padding: 13px 24px; cursor: pointer; text-decoration: none;
  box-shadow: 0 8px 24px -8px rgba(139,92,246,0.7);
  transition: transform .25s ease, box-shadow .25s ease; position: relative; overflow: hidden;
}
.cta-btn::after {
  content: ''; position: absolute; inset: 0; background: linear-gradient(120deg, var(--cyan), var(--violet));
  opacity: 0; transition: opacity .3s ease;
}
.cta-btn:hover { transform: translateY(-3px); box-shadow: 0 14px 30px -8px rgba(34,211,238,0.55); }
.cta-btn:hover::after { opacity: 1; }
.cta-btn > * { position: relative; z-index: 1; }
.cta-btn.small { padding: 9px 18px; font-size: 13.5px; }

.ghost-btn {
  background: transparent; border: 1px solid var(--border); color: var(--text);
  font-weight: 600; font-size: 14.5px; border-radius: 999px; padding: 13px 24px; cursor: pointer;
  transition: all .25s ease;
}
.ghost-btn:hover { border-color: var(--cyan); color: var(--cyan); background: rgba(34,211,238,0.06); }

.mobile-menu { max-height: 0; overflow: hidden; transition: max-height .35s ease; display: flex; flex-direction: column; padding: 0 24px; }
.mobile-menu.open { max-height: 320px; padding: 10px 24px 20px; border-top: 1px solid var(--border); }
.mobile-link { background: none; border: none; color: var(--text-muted); text-align: left; padding: 12px 4px; font-size: 15px; cursor: pointer; border-bottom: 1px solid var(--border); }
.mobile-socials { display: flex; gap: 10px; margin-top: 14px; }

/* ---------- hero ---------- */
.hero { position: relative; padding: 150px 24px 100px; min-height: 100vh; display: flex; align-items: center; }
.hero-bg { position: absolute; inset: 0; overflow: hidden; z-index: 0; }
.blob { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .45; animation: blobFloat 14s ease-in-out infinite; }
.blob-1 { width: 420px; height: 420px; background: var(--violet); top: -80px; left: -80px; }
.blob-2 { width: 380px; height: 380px; background: var(--cyan); bottom: -100px; right: -60px; animation-delay: -4s; }
.blob-3 { width: 300px; height: 300px; background: var(--pink); top: 40%; left: 55%; animation-delay: -8s; opacity: .25; }
@keyframes blobFloat {
  0%, 100% { transform: translate(0,0) scale(1); }
  33% { transform: translate(40px,-30px) scale(1.08); }
  66% { transform: translate(-30px,20px) scale(0.95); }
}
.grid-overlay {
  position: absolute; inset: 0;
  background-image: linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
  background-size: 44px 44px;
  mask-image: radial-gradient(ellipse 70% 60% at 50% 30%, black 40%, transparent 100%);
}
.spotlight {
  position: absolute; inset: 0;
  background: radial-gradient(500px circle at var(--mx) var(--my), rgba(139,92,246,0.18), transparent 60%);
  transition: background .1s ease;
}

.hero-inner {
  position: relative; z-index: 2; max-width: 1180px; margin: 0 auto;
  display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 50px; align-items: center; width: 100%;
}
.eyebrow {
  display: inline-flex; align-items: center; gap: 8px; font-family: 'JetBrains Mono', monospace;
  font-size: 12.5px; letter-spacing: 1.6px; color: var(--cyan); background: rgba(34,211,238,0.08);
  border: 1px solid rgba(34,211,238,0.25); padding: 7px 14px; border-radius: 999px; margin-bottom: 20px;
}
.eyebrow-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--cyan); box-shadow: 0 0 8px var(--cyan); animation: pulseDot 1.8s ease-in-out infinite; }
@keyframes pulseDot { 0%,100% { opacity: 1; transform: scale(1);} 50% { opacity: .4; transform: scale(0.7);} }

.hero-title { font-size: clamp(34px, 5vw, 56px); font-weight: 800; line-height: 1.08; letter-spacing: -1px; margin-bottom: 14px; }
.typewriter-line { display: flex; align-items: center; gap: 3px; font-family: 'JetBrains Mono', monospace; font-size: clamp(15px, 2vw, 19px); color: var(--violet-light); margin-bottom: 20px; min-height: 26px; }
.cursor { width: 2px; height: 20px; background: var(--cyan); animation: blink 0.9s step-end infinite; }
@keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }

.hero-desc { color: var(--text-muted); font-size: 16px; line-height: 1.7; max-width: 520px; margin-bottom: 30px; }
.hero-actions { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 30px; }
.hero-socials { display: flex; gap: 10px; flex-wrap: wrap; }
.social-pill {
  display: flex; align-items: center; gap: 7px; font-size: 13.5px; color: var(--text-muted);
  border: 1px solid var(--border); padding: 9px 16px; border-radius: 999px; text-decoration: none; transition: all .25s ease;
}
.social-pill:hover { color: var(--text); border-color: var(--violet); background: var(--surface); transform: translateY(-2px); }

/* ---------- hero visual ---------- */
.hero-visual { display: flex; justify-content: center; position: relative; }
.portrait-wrap { position: relative; width: 320px; height: 320px; }
.portrait-ring {
  position: absolute; inset: -14px; border-radius: 50%;
  border: 1.5px dashed rgba(139,92,246,0.5);
  animation: spin 18s linear infinite;
}
.ring-2 { inset: -30px; border-color: rgba(34,211,238,0.3); animation-duration: 26s; animation-direction: reverse; }
@keyframes spin { from { transform: rotate(0deg);} to { transform: rotate(360deg);} }
.portrait-glow {
  position: absolute; inset: 10px; border-radius: 50%;
  background: radial-gradient(circle, rgba(139,92,246,0.55), transparent 70%);
  filter: blur(30px); animation: glowPulse 4s ease-in-out infinite;
}
@keyframes glowPulse { 0%,100% { opacity: .6; } 50% { opacity: 1; } }
.portrait-frame {
  position: absolute; inset: 0; border-radius: 50%; overflow: hidden;
  border: 3px solid rgba(255,255,255,0.12);
  box-shadow: 0 20px 60px -15px rgba(139,92,246,0.6);
  animation: floatY 5s ease-in-out infinite;
}
@keyframes floatY { 0%,100% { transform: translateY(0);} 50% { transform: translateY(-14px);} }
.portrait-img { width: 100%; height: 100%; object-fit: cover; }

.orbit-badge {
  position: absolute; display: flex; align-items: center; gap: 6px;
  background: rgba(13,12,22,0.85); backdrop-filter: blur(8px);
  border: 1px solid var(--border); padding: 7px 12px; border-radius: 999px;
  font-size: 12.5px; font-weight: 600; color: var(--text);
  animation: floatY 4.5s ease-in-out infinite;
}
.badge-1 { top: 6%; right: -8%; color: var(--cyan); animation-delay: -1s; }
.badge-2 { bottom: 12%; left: -14%; color: var(--violet-light); animation-delay: -2.4s; }
.badge-3 { top: 55%; right: -18%; color: var(--pink); animation-delay: -3.6s; }

.terminal-card {
  position: absolute; bottom: -60px; left: -70px; width: 250px;
  background: rgba(13,12,22,0.92); backdrop-filter: blur(10px);
  border: 1px solid var(--border); border-radius: 14px; padding: 14px 16px;
  box-shadow: 0 20px 50px -15px rgba(0,0,0,0.6);
  animation: floatY 6s ease-in-out infinite; animation-delay: -2s;
}
.terminal-dots { display: flex; gap: 6px; margin-bottom: 10px; }
.terminal-dots span { width: 9px; height: 9px; border-radius: 50%; background: var(--border); }
.terminal-dots span:nth-child(1) { background: #f87171; }
.terminal-dots span:nth-child(2) { background: #fbbf24; }
.terminal-dots span:nth-child(3) { background: #34d399; }
.terminal-code { font-family: 'JetBrains Mono', monospace; font-size: 10.8px; line-height: 1.6; color: var(--cyan); margin: 0; white-space: pre-wrap; }

/* ---------- sections ---------- */
.section { padding: 110px 24px; position: relative; z-index: 1; }
.section-alt { background: rgba(13,12,22,0.55); backdrop-filter: blur(2px); }
.section-inner { max-width: 1180px; margin: 0 auto; }
.section-head { max-width: 640px; margin-bottom: 50px; }
.section-eyebrow {
  font-family: 'JetBrains Mono', monospace; font-size: 12.5px; letter-spacing: 1.6px;
  color: var(--violet-light); text-transform: uppercase; display: block; margin-bottom: 12px;
}
.section-eyebrow.center { text-align: center; }
.section-title { font-size: clamp(28px, 3.6vw, 40px); font-weight: 800; line-height: 1.2; letter-spacing: -0.5px; }
.section-title.center { text-align: center; }
.section-sub { color: var(--text-muted); margin-top: 14px; font-size: 15.5px; line-height: 1.7; }
.section-sub.center { text-align: center; margin-left: auto; margin-right: auto; }
.inline-link { color: var(--cyan); text-decoration: none; border-bottom: 1px solid rgba(34,211,238,0.4); }

/* ---------- about ---------- */
.about-grid { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: 60px; align-items: center; }
.about-photo-frame {
  position: relative; border-radius: 24px; overflow: hidden; border: 1px solid var(--border);
  box-shadow: 0 25px 60px -20px rgba(139,92,246,0.4);
  transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) scale(1);
  transition: transform .35s cubic-bezier(.16,.84,.44,1), border-color .35s ease, box-shadow .35s ease;
  cursor: pointer;
}
.about-photo-frame:hover {
  border-color: var(--cyan);
  box-shadow: 0 30px 70px -18px rgba(34,211,238,0.55), 0 0 0 1px rgba(34,211,238,0.4), 0 0 40px rgba(139,92,246,0.35);
}
.about-photo-frame:hover img { transform: scale(1.07); }
.about-photo-frame img { width: 100%; display: block; aspect-ratio: 4/5; object-fit: cover; transition: transform .6s cubic-bezier(.16,.84,.44,1); }
.about-photo-shine {
  position: absolute; inset: 0; z-index: 2; pointer-events: none;
  background: linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.25) 40%, rgba(34,211,238,0.15) 50%, transparent 60%);
  background-size: 250% 250%; background-position: 120% 0%; opacity: 0; transition: opacity .3s ease;
}
.about-photo-frame:hover .about-photo-shine { opacity: 1; animation: shineSweep 1.1s ease forwards; }
@keyframes shineSweep { from { background-position: 120% 0%; } to { background-position: -20% 100%; } }
.about-photo-tag {
  position: absolute; bottom: 16px; left: 16px; display: flex; align-items: center; gap: 6px;
  background: rgba(8,7,13,0.75); backdrop-filter: blur(8px); border: 1px solid var(--border);
  padding: 8px 14px; border-radius: 999px; font-size: 12.5px; color: var(--text);
}
.about-text { color: var(--text-muted); line-height: 1.8; font-size: 15.5px; margin-top: 18px; }
.stats-row { display: flex; gap: 30px; margin-top: 40px; flex-wrap: wrap; }
.stat-card { min-width: 130px; }
.stat-number { font-family: 'Sora'; font-weight: 800; font-size: 34px; background: linear-gradient(120deg, var(--violet-light), var(--cyan)); -webkit-background-clip: text; background-clip: text; color: transparent; }
.stat-suffix { font-size: 22px; }
.stat-label { color: var(--text-dim); font-size: 13px; margin-top: 4px; }

/* ---------- skills ---------- */
.skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.skill-card {
  background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 20px;
  transition: all .3s ease; position: relative;
}
.skill-card:hover { transform: translateY(-6px); border-color: var(--violet); box-shadow: 0 20px 40px -18px rgba(139,92,246,0.5); }
.skill-top { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.skill-icon { display: flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 10px; background: rgba(139,92,246,0.15); color: var(--violet-light); }
.skill-name { font-weight: 600; font-size: 14.5px; flex: 1; }
.skill-level { font-family: 'JetBrains Mono', monospace; font-size: 12.5px; color: var(--cyan); }
.skill-bar-track { height: 6px; border-radius: 999px; background: rgba(255,255,255,0.06); overflow: hidden; }
.skill-bar-fill {
  height: 100%; width: 0; border-radius: 999px;
  background: linear-gradient(90deg, var(--violet), var(--cyan));
  animation: fillBar 1.4s cubic-bezier(.16,.84,.44,1) forwards; animation-play-state: paused;
}
.skill-card { animation: none; }
.reveal-in .skill-bar-fill { animation-play-state: running; }
@keyframes fillBar { from { width: 0; } to { width: var(--target); } }
.skill-group { display: inline-block; margin-top: 12px; font-size: 11px; color: var(--text-dim); text-transform: uppercase; letter-spacing: 1px; }

/* ---------- projects ---------- */
.projects-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
.span-2 { grid-column: span 2; }
.project-card {
  display: block; position: relative; background: var(--surface); border: 1px solid var(--border);
  border-radius: 18px; padding: 26px; text-decoration: none; color: var(--text); overflow: hidden;
  transition: transform .3s cubic-bezier(.16,.84,.44,1), border-color .35s ease, box-shadow .35s ease; height: 100%;
  transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(0);
}
.project-card:hover { transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(-8px); border-color: var(--cyan); box-shadow: 0 25px 50px -20px rgba(34,211,238,0.4); }
.project-card-glow {
  position: absolute; inset: -1px; opacity: 0; transition: opacity .4s ease; pointer-events: none;
  background: radial-gradient(300px circle at var(--mx, 30%) var(--my, 0%), rgba(139,92,246,0.25), transparent 60%);
}
.project-card:hover .project-card-glow { opacity: 1; }
.project-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
.project-icon { display: flex; align-items: center; justify-content: center; width: 38px; height: 38px; border-radius: 10px; background: rgba(139,92,246,0.15); color: var(--violet-light); }
.project-ext { color: var(--text-dim); transition: all .3s ease; }
.project-card:hover .project-ext { color: var(--cyan); transform: translate(2px,-2px); }
.project-title { font-size: 19px; font-weight: 700; margin-bottom: 10px; }
.project-desc { color: var(--text-muted); font-size: 14px; line-height: 1.65; margin-bottom: 18px; }
.project-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
.tag { font-size: 11.5px; padding: 5px 11px; border-radius: 999px; background: rgba(34,211,238,0.08); color: var(--cyan); border: 1px solid rgba(34,211,238,0.2); }
.project-repo { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--text-dim); }
.project-card.featured { background: linear-gradient(150deg, rgba(139,92,246,0.1), var(--surface)); }

/* ---------- contact ---------- */
.contact-card {
  position: relative; max-width: 720px; margin: 0 auto; text-align: center;
  background: var(--surface); border: 1px solid var(--border); border-radius: 28px; padding: 60px 40px; overflow: hidden;
}
.contact-glow {
  position: absolute; top: -40%; left: 50%; transform: translateX(-50%);
  width: 500px; height: 300px; background: radial-gradient(circle, rgba(139,92,246,0.35), transparent 70%);
  filter: blur(20px); pointer-events: none;
}
.contact-actions { display: flex; justify-content: center; margin: 30px 0; position: relative; z-index: 1; }
.contact-links { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; position: relative; z-index: 1; }
.contact-pill {
  display: flex; align-items: center; gap: 12px; text-align: left; text-decoration: none; color: var(--text);
  border: 1px solid var(--border); border-radius: 16px; padding: 14px 20px; transition: all .3s ease; background: rgba(255,255,255,0.02);
}
.contact-pill:hover { border-color: var(--violet); transform: translateY(-4px); background: var(--surface-strong); }
.contact-pill strong { display: block; font-size: 14px; }
.contact-pill small { color: var(--text-dim); font-size: 12px; }

/* ---------- footer ---------- */
.footer { background: rgba(13,12,22,0.65); backdrop-filter: blur(4px); border-top: 1px solid var(--border); padding: 60px 24px 24px; position: relative; z-index: 1; }
.footer-inner { max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 40px; padding-bottom: 40px; border-bottom: 1px solid var(--border); }
.footer-brand p { color: var(--text-muted); font-size: 13.5px; margin-top: 12px; line-height: 1.6; max-width: 260px; }
.footer-links { display: flex; flex-direction: column; gap: 12px; }
.footer-heading { font-size: 12px; text-transform: uppercase; letter-spacing: 1.3px; color: var(--text-dim); margin-bottom: 4px; }
.footer-links button, .footer-links a { background: none; border: none; color: var(--text-muted); text-align: left; font-size: 14px; cursor: pointer; text-decoration: none; display: flex; align-items: center; gap: 8px; transition: color .2s ease; padding: 0; }
.footer-links button:hover, .footer-links a:hover { color: var(--cyan); }
.footer-bottom { max-width: 1180px; margin: 0 auto; display: flex; justify-content: space-between; padding-top: 24px; color: var(--text-dim); font-size: 12.5px; flex-wrap: wrap; gap: 10px; }

/* ---------- back to top ---------- */
.back-to-top {
  position: fixed; bottom: 28px; right: 28px; width: 46px; height: 46px; border-radius: 50%;
  background: linear-gradient(120deg, var(--violet), var(--cyan)); border: none; color: #fff;
  display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 90;
  opacity: 0; transform: translateY(20px) scale(0.8); pointer-events: none;
  transition: all .35s cubic-bezier(.16,.84,.44,1); box-shadow: 0 10px 30px -8px rgba(139,92,246,0.7);
}
.back-to-top.show { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }
.back-to-top:hover { transform: translateY(-4px) scale(1.05); }

/* ---------- responsive ---------- */
@media (max-width: 980px) {
  .hero-inner { grid-template-columns: 1fr; text-align: center; }
  .hero-desc { margin-left: auto; margin-right: auto; }
  .hero-actions, .hero-socials { justify-content: center; }
  .hero-visual { margin-top: 60px; }
  .about-grid { grid-template-columns: 1fr; }
  .about-photo-frame { max-width: 340px; margin: 0 auto; }
  .skills-grid { grid-template-columns: repeat(2, 1fr); }
  .projects-grid { grid-template-columns: 1fr; }
  .span-2 { grid-column: span 1; }
  .footer-inner { grid-template-columns: 1fr; }
  .nav-links, .nav-actions .cta-btn { display: none; }
  .nav-actions .icon-btn { display: none; }
}
@media (max-width: 640px) {
  .nav-links { display: none; }
  .nav-actions { display: none; }
  .hamburger { display: block; }
  .skills-grid { grid-template-columns: 1fr; }
  .terminal-card { display: none; }
  .portrait-wrap { width: 240px; height: 240px; }
  .orbit-badge { font-size: 11px; padding: 5px 9px; }
}
`;
