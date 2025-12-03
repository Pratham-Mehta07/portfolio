// App.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Code2,
  Terminal,
  User,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import {
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiSpringboot,
  SiPython,
  SiMysql,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiGithubactions,
} from "react-icons/si";
import { FaJava, FaBars, FaTimes } from "react-icons/fa";
import "./index.css";

export default function App() {
  const [active, setActive] = useState("home");
  const [navOpen, setNavOpen] = useState(false);

  // now includes education
  const sections = [
    "home",
    "about",
    "skills",
    "projects",
    "education",
    "contact",
  ];

  useEffect(() => {
    const onScroll = () => {
      const now = sections.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });
      if (now) setActive(now);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setNavOpen(false);
  };

  const skills = [
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "React", icon: <SiReact /> },
    { name: "Node.js", icon: <SiNodedotjs /> },
    { name: "Express", icon: <SiExpress /> },
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "Spring Boot", icon: <SiSpringboot /> },
    { name: "Java", icon: <FaJava /> },
    { name: "Python", icon: <SiPython /> },
    { name: "MySQL", icon: <SiMysql /> },
    { name: "PostgreSQL", icon: <SiPostgresql /> },
    { name: "Docker", icon: <SiDocker /> },
    { name: "Git", icon: <SiGit /> },
    { name: "GitHub Actions", icon: <SiGithubactions /> },
  ];

  const projects = [
    {
      title: "SyncUp — Video Conferencing",
      desc: "Real-time meetings using WebRTC + Socket.io. React front-end with Node backend, room management, and session authentication.",
      tech: ["WebRTC", "Socket.io", "React", "Node.js"],
      live: "https://syncup-wi6l.onrender.com/",
      repo: "https://github.com/Pratham-Mehta07",
    },
    {
      title: "NeerSetu — Groundwater Insights",
      desc: "AI chatbot on groundwater datasets. LangChain + FastAPI backend powering conversational insights and visual analytics.",
      tech: ["React", "FastAPI", "LangChain", "Chart.js"],
      live: "https://neer-setu.vercel.app/",
      repo: "https://github.com/Pratham-Mehta07",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1 * i,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  const [pfpOpen, setPfpOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand + avatar */}
          <button
            onClick={() => setPfpOpen(true)}
            className="flex items-center gap-3 group"
          >
            <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-500 via-violet-500 to-indigo-500 p-[2px] shadow-md shadow-purple-900/40">
              <div className="w-full h-full rounded-2xl bg-slate-950 overflow-hidden flex items-center justify-center">
                <img
                  src="/passport photo.jpg"
                  alt="Pratham Mehta"
                  className="w-full h-full object-cover object-[50%_20%]"
                />
              </div>
            </div>

            <div className="flex flex-col items-start">
              <span className="text-sm font-semibold tracking-tight">
                Pratham Mehta
              </span>
              <span className="text-[11px] text-slate-400 group-hover:text-purple-300 transition">
                Full-Stack & Backend Developer
              </span>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {sections.map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`text-xs uppercase tracking-[0.18em] relative font-medium transition ${
                  active === id
                    ? "text-purple-300"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {id}
                {active === id && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 via-violet-400 to-indigo-400 rounded-full" />
                )}
              </button>
            ))}
            <a
              href="/Pratham_Mehta_Resume.pdf"
              download="Pratham_Mehta_Resume.pdf"
              className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full border border-purple-500/70 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 text-purple-200 hover:from-purple-600/40 hover:to-indigo-600/40 hover:border-purple-300 transition"
            >
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile nav toggle */}
          <button
            onClick={() => setNavOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-700 bg-slate-900/60 text-slate-200"
          >
            {navOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
          </button>
        </div>

        {/* Mobile menu */}
        {navOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-950">
            <div className="max-w-6xl mx-auto px-4 py-3 space-y-1">
              {sections.map((id) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className={`block w-full text-left px-2 py-2 rounded-md text-sm font-medium ${
                    active === id
                      ? "text-purple-300 bg-slate-900"
                      : "text-slate-300 hover:bg-slate-900"
                  }`}
                >
                  {id[0].toUpperCase() + id.slice(1)}
                </button>
              ))}
              <a
                href="/Pratham_Mehta_Resume.pdf"
                download="Pratham_Mehta_Resume.pdf"
                className="mt-2 inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full border border-purple-500/70 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 text-purple-200"
              >
                Resume
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* PFP MODAL – keep this OUTSIDE the <nav> */}
      {pfpOpen && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fadeIn"
          onClick={() => setPfpOpen(false)}
        >
          <div
            className="max-w-xs w-[85vw] sm:w-80 rounded-2xl overflow-hidden shadow-2xl animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src="/passport photo.jpg"
              alt="Profile Full View"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* HERO */}
      <header
        id="home"
        className="relative pt-28 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-32 overflow-hidden"
      >
        {/* Background accents */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 -left-32 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />
          <div className="absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(148,163,184,0.08),_transparent_55%)]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-10 lg:gap-16 items-center">
            {/* Left: text */}
            <div>
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 mb-5 text-[11px] tracking-[0.2em] uppercase text-slate-300"
              >
                <Terminal size={14} />
                Backend-first MERN & Spring Boot
              </motion.div>

              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={1}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-50"
              >
                Building reliable,{" "}
                <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
                  backend-driven
                </span>{" "}
                web platforms.
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={2}
                className="mt-5 text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed"
              >
                I&apos;m Pratham, a full-stack developer focused on clean APIs,
                scalable architectures, and cloud-ready deployments using the{" "}
                <span className="text-purple-300 font-medium">MERN stack</span>{" "}
                and{" "}
                <span className="text-purple-300 font-medium">Spring Boot</span>
                . I enjoy turning ideas into production-ready systems.
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={3}
                className="mt-7 flex flex-wrap items-center gap-4"
              >
                <a
                  href="mailto:mehtapratham2005@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 hover:from-purple-500/90 hover:to-indigo-500/90 transition"
                >
                  <Mail size={16} />
                  Let&apos;s talk
                </a>
                <button
                  onClick={() => scrollTo("projects")}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950/80 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-purple-400 hover:text-purple-200 transition"
                >
                  <Code2 size={16} />
                  View projects
                </button>
              </motion.div>

              {/* Social links */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={4}
                className="mt-7 flex items-center gap-4"
              >
                <a
                  href="https://github.com/Pratham-Mehta07"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-700 bg-slate-900/60 text-slate-200 hover:text-white hover:border-purple-400 hover:bg-slate-900 transition"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/mehtapratham05"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-700 bg-slate-900/60 text-slate-200 hover:text-white hover:border-purple-400 hover:bg-slate-900 transition"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="mailto:mehtapratham2005@gmail.com"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-700 bg-slate-900/60 text-slate-200 hover:text-white hover:border-purple-400 hover:bg-slate-900 transition"
                >
                  <Mail size={18} />
                </a>
              </motion.div>
            </div>

            {/* Right: profile / stack card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="relative"
            >
              <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-purple-500/40 via-slate-900 to-indigo-500/40 blur-2xl opacity-70" />
              <div className="relative rounded-3xl border border-slate-700/80 bg-gradient-to-br from-slate-950 via-slate-950/90 to-slate-900/90 px-6 py-6 sm:px-8 sm:py-7 shadow-2xl shadow-black/60">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center justify-center h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-500 text-white">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                      Developer snapshot
                    </p>
                    <p className="text-sm font-semibold text-slate-100">
                      Full-Stack & Backend
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-xs sm:text-sm font-mono text-slate-300">
                  <div className="flex">
                    <span className="w-6 text-slate-500 select-none">1</span>
                    <span className="text-purple-300">const</span>
                    <span className="ml-2 text-slate-100">developer</span>
                    <span className="mx-2 text-slate-500">=</span>
                    <span className="text-purple-300">{"{"}</span>
                  </div>
                  <div className="flex">
                    <span className="w-6 text-slate-500 select-none">2</span>
                    <span className="ml-4 text-sky-400">name</span>
                    <span className="mx-1 text-slate-500">:</span>
                    <span className="text-emerald-300">
                      &quot;Pratham Mehta&quot;
                    </span>
                    <span className="text-slate-500">,</span>
                  </div>
                  <div className="flex">
                    <span className="w-6 text-slate-500 select-none">3</span>
                    <span className="ml-4 text-sky-400">role</span>
                    <span className="mx-1 text-slate-500">:</span>
                    <span className="text-emerald-300">
                      &quot;Full-Stack Developer&quot;
                    </span>
                    <span className="text-slate-500">,</span>
                  </div>
                  <div className="flex">
                    <span className="w-6 text-slate-500 select-none">4</span>
                    <span className="ml-4 text-sky-400">stack</span>
                    <span className="mx-1 text-slate-500">:</span>
                    <span className="text-amber-300">
                      [&apos;MERN&apos;, &apos;Spring&nbsp;Boot&apos;]
                    </span>
                    <span className="text-slate-500">,</span>
                  </div>
                  <div className="flex">
                    <span className="w-6 text-slate-500 select-none">5</span>
                    <span className="ml-4 text-sky-400">focus</span>
                    <span className="mx-1 text-slate-500">:</span>
                    <span className="text-emerald-300">
                      &quot;APIs • Systems design • Cloud&quot;
                    </span>
                    <span className="text-slate-500">,</span>
                  </div>
                  <div className="flex">
                    <span className="w-6 text-slate-500 select-none">6</span>
                    <span className="ml-4 text-sky-400">learning</span>
                    <span className="mx-1 text-slate-500">:</span>
                    <span className="text-emerald-300">
                      &quot;Microservices &amp; DevOps&quot;
                    </span>
                  </div>
                  <div className="flex">
                    <span className="w-6 text-slate-500 select-none">7</span>
                    <span className="text-purple-300">{"};"}</span>
                  </div>
                  <div className="flex mt-2">
                    <span className="w-6 text-slate-500 select-none">8</span>
                    <span className="text-slate-500">
                      // shipping reliable systems.
                    </span>
                  </div>
                </div>

                {/* Tech row */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {["MERN", "Spring Boot", "REST APIs", "CI/CD"].map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-[11px] text-slate-300"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <section
        id="about"
        className="py-20 sm:py-24 border-t border-slate-800/70 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-300 mb-4">
              <User size={14} />
              About
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-50 mb-4">
              Backend-first engineer with a product mindset.
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              I design and build web applications that are maintainable,
              well-structured, and ready to scale. From REST APIs and data
              modelling to integrating front-end interfaces, I care about clear
              boundaries, good DX, and observability.
            </p>
            <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
              Recently I&apos;ve been exploring microservices patterns,
              containerisation, and cloud deployments so that I can design
              resilient distributed systems, not just individual services.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 grid gap-5 sm:grid-cols-3"
          >
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <p className="text-xs text-slate-400 uppercase tracking-[0.18em] mb-2">
                What I enjoy
              </p>
              <p className="text-sm text-slate-200">
                Designing API contracts, structuring backend services, and
                thinking about how the system behaves in production.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <p className="text-xs text-slate-400 uppercase tracking-[0.18em] mb-2">
                How I work
              </p>
              <p className="text-sm text-slate-200">
                Start from requirements, map flows and data, then iterate with
                tight feedback loops and automated checks.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <p className="text-xs text-slate-400 uppercase tracking-[0.18em] mb-2">
                Currently learning
              </p>
              <p className="text-sm text-slate-200">
                Microservices, observability, container orchestration, and cloud
                infrastructure for production-grade deployments.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS – lean, with animated visual rail */}
      <section
        id="skills"
        className="py-16 sm:py-20 border-t border-slate-800/70 bg-slate-950"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-2">
                Tech I work with
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-50">
                My stack, in practice
              </h2>
              <p className="mt-2 text-sm text-slate-400 max-w-xl">
                I&apos;m most comfortable in backend-leaning full-stack work:
                designing REST APIs, modelling data, and deploying containerised
                services — with just enough frontend to ship polished products.
              </p>
            </div>
          </motion.div>

          {/* Two short story cards */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={0.5}
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-4 md:grid-cols-2 mb-10"
          >
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400 mb-2">
                Core strengths
              </p>
              <ul className="text-sm text-slate-200 space-y-1.5">
                <li>• Designing and implementing REST APIs.</li>
                <li>• Authentication, authorisation & request validation.</li>
                <li>• Database schema design and query optimisation.</li>
                <li>• Wiring up CI/CD and containerised deployments.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400 mb-2">
                How I like to work
              </p>
              <ul className="text-sm text-slate-200 space-y-1.5">
                <li>• Start from flows & data models, then APIs, then UI.</li>
                <li>• Keep services observable with meaningful logs.</li>
                <li>• Prefer small, incremental releases over big rewrites.</li>
                <li>• Automate what&apos;s repetitive using scripts & CI.</li>
              </ul>
            </div>
          </motion.div>

          {/* Animated visual stack rail */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500 mb-3">
              Visual stack overview
            </p>

            <div className="relative overflow-hidden">
              {/* gradient fades on left/right for nicer look */}
              <div className="pointer-events-none absolute left-0 top-0 h-full w-10 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
              <div className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-slate-950 via-slate-950/80 to-transparent" />

              {/* looping rail */}
              <motion.div
                className="flex gap-4 py-2"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  duration: 22,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {[...skills, ...skills].map((skill, idx) => (
                  <div
                    key={`${skill.name}-${idx}`}
                    className="min-w-[90px] sm:min-w-[110px] rounded-2xl border border-slate-800 bg-slate-950/80 px-3 py-3 flex flex-col items-center justify-center gap-1.5"
                  >
                    <div className="text-xl sm:text-2xl">{skill.icon}</div>
                    <p className="text-[11px] text-slate-300 text-center">
                      {skill.name}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="py-20 sm:py-24 border-t border-slate-800/70 bg-slate-950"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-2">
                Work
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-50">
                Featured projects
              </h2>
              <p className="mt-2 text-sm text-slate-400 max-w-xl">
                A selection of projects that showcase my focus on real-time
                systems, AI-assisted tooling, and production-ready web apps.
              </p>
            </div>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <motion.article
                key={p.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={i}
                className="group relative rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900/90 p-5 sm:p-6 hover:border-purple-500/70 hover:shadow-xl hover:shadow-purple-900/40 transition"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-slate-50 group-hover:text-purple-200 transition">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">
                      {p.tech.join(" • ")}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-700 bg-slate-950/80 text-slate-200 hover:border-purple-400 hover:text-purple-200 transition"
                        aria-label="Live demo"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-700 bg-slate-950/80 text-slate-200 hover:border-purple-400 hover:text-purple-200 transition"
                        aria-label="Repository"
                      >
                        <Github size={16} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  {p.desc}
                </p>

                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center rounded-full border border-slate-800 bg-slate-950/80 px-3 py-1 text-[11px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION & HIGHLIGHTS */}
      <section
        id="education"
        className="py-20 sm:py-24 border-t border-slate-800/70 bg-slate-950"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-2">
                Background
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-50">
                Education & highlights
              </h2>
              <p className="mt-2 text-sm text-slate-400 max-w-xl">
                Formal education and milestones that shape how I think about
                engineering and problem solving.
              </p>
            </div>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Education card – edit with your real details */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-500 text-white">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                    Education
                  </p>
                  <p className="text-sm font-semibold text-slate-100">
                    {/* Replace this block with your real details */}
                    B.Tech in Computer Science
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-300">
                {/* Placeholder values – change to your college & dates */}
                Pandit DeenDayal Energy University • 2023 – 2027
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-500">
                Relevant coursework
              </p>
              <ul className="mt-2 text-sm text-slate-300 space-y-1">
                <li>• Data Structures & Algorithms</li>
                <li>• Database Management Systems (DBMS)</li>
                <li>• Operating Systems & Computer Networks</li>
                <li>• Software Engineering</li>
              </ul>
            </motion.div>

            {/* Highlights / SIH card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={1}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6"
            >
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400 mb-2">
                Highlights
              </p>
              <h3 className="text-sm font-semibold text-slate-100 mb-3">
                Smart India Hackathon 2025 – Finalist
              </h3>
              <p className="text-sm text-slate-300 mb-3">
                Finalist team member at{" "}
                <span className="text-purple-300 font-medium">
                  Smart India Hackathon 2025
                </span>{" "}
                for building <span className="font-medium">NeerSetu</span>, an
                AI-powered groundwater insights platform that combines
                domain-specific datasets with a conversational interface.
              </p>
              <ul className="text-sm text-slate-300 space-y-1 mb-4">
                <li>• Worked on backend architecture and data pipelines.</li>
                <li>
                  • Integrated LangChain and FastAPI for the AI assistant.
                </li>
                <li>• Built visual dashboards for groundwater analytics.</li>
              </ul>
              <a
                href="https://neer-setu.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-purple-300 hover:text-purple-100"
              >
                View NeerSetu project
                <ExternalLink size={14} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-20 sm:py-24 border-t border-slate-800/70 bg-slate-950"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-3">
              Contact
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-50 mb-4">
              Open to collaborations and opportunities.
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto mb-8">
              Whether you&apos;re looking for a backend-leaning full-stack
              developer, exploring internship opportunities, or want to discuss
              a project, I&apos;d love to connect.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="mailto:mehtapratham2005@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 hover:from-purple-500/90 hover:to-indigo-500/90 transition"
              >
                <Mail size={16} />
                Email me
              </a>
              <a
                href="https://www.linkedin.com/in/mehtapratham05"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950/80 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-purple-400 hover:text-purple-200 transition"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
              <a
                href="https://github.com/Pratham-Mehta07"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950/80 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-purple-400 hover:text-purple-200 transition"
              >
                <Github size={16} />
                GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/70 bg-slate-950 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-slate-300 font-medium">Pratham Mehta</span>.{" "}
            Built with React & Tailwind CSS.
          </p>
          <p className="text-[11px]">
            Focused on clean APIs, scalable systems & cloud-ready deployments.
          </p>
        </div>
      </footer>
    </div>
  );
}
