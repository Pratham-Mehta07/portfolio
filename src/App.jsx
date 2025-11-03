// App.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Code2,
  Terminal,
  Sparkles,
  User,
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
import {
  FaReact,
  FaNodeJs,
  FaJava,
  FaAws,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import "./index.css"; // keep your existing CSS if any

export default function App() {
  // scroll spy active link
  const [active, setActive] = useState("home");
  const [navOpen, setNavOpen] = useState(false);

  // mouse parallax for subtle depth on hero (optional)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const sections = ["home", "about", "skills", "projects", "contact"];
      const now = sections.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 140 && rect.bottom >= 140;
      });
      if (now) setActive(now);
    };
    const onMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
    };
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
    { name: "Postgres", icon: <SiPostgresql /> },
    { name: "Docker", icon: <SiDocker /> },
    { name: "Git", icon: <SiGit /> },
    { name: "GitHub Actions", icon: <SiGithubactions /> },
  ];

  const projects = [
    {
      title: "SyncUp — Video Conferencing",
      desc: "Real-time meetings using WebRTC + Socket.io. React front-end with a Node backend and session auth.",
      tech: ["WebRTC", "Socket.io", "React", "Node.js"],
      live: "https://syncup-wi6l.onrender.com/",
      repo: "https://github.com/Pratham-Mehta07",
    },
    {
      title: "NeerSetu — Groundwater Insights",
      desc: "AI chatbot for groundwater datasets — LangChain + FastAPI backend, interactive data visualizations.",
      tech: ["React", "FastAPI", "LangChain", "Chart.js"],
      live: "https://neer-setu.vercel.app/",
      repo: "https://github.com/Pratham-Mehta07",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-gray-100 antialiased overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed w-full z-50 top-0 transition-all duration-300 bg-black/60 backdrop-blur-md border-b border-purple-900/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => scrollTo("home")}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 flex items-center justify-center text-white shadow">
              <Code2 size={18} />
            </div>
            <div>
              <div className="text-lg font-bold text-white">Pratham Mehta</div>
              <div className="text-xs text-purple-400">
                Full-Stack Developer
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["home", "about", "skills", "projects", "contact"].map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`text-sm font-medium transition relative ${
                  active === id
                    ? "text-purple-400"
                    : "text-gray-300 hover:text-purple-400"
                }`}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
                {active === id && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-600 to-purple-400 rounded-full"></span>
                )}
              </button>
            ))}
            <a
              href="/Pratham_Mehta_Resume.pdf"
              download="Pratham_Mehta_Resume.pdf"
              className="text-sm px-5 py-2 rounded-lg border border-purple-500 text-purple-400 hover:bg-purple-600 hover:text-white transition"
            >
              Resume
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setNavOpen(!navOpen)}
              className="p-2 rounded-lg bg-purple-900/20 border border-purple-800/50 text-purple-300"
            >
              {navOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {navOpen && (
          <div className="md:hidden px-6 pb-4 bg-black/95 border-t border-purple-900/30">
            <div className="flex flex-col space-y-3 pt-4">
              {["home", "about", "skills", "projects", "contact"].map((id) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="text-left text-gray-200 font-medium py-2 hover:text-purple-400 transition"
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              ))}
              <a
                href="/Pratham_Mehta_Resume.pdf"
                download="Pratham_Mehta_Resume.pdf"
                className="text-sm px-5 py-2 rounded-lg border border-purple-500 text-purple-400 hover:bg-purple-600 hover:text-white transition"
              >
                Resume
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* HERO — restored layout + animated subtle GRID behind */}
      <header
        id="home"
        className="min-h-screen flex items-center pt-20 relative overflow-hidden"
      >
        {/* grid background */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div
            className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] animate-grid"
            style={{ mixBlendMode: "overlay" }}
          />
        </div>

        {/* subtle radial glows */}
        <div className="absolute inset-0">
          <div className="absolute top-8 left-1/4 w-80 h-80 bg-purple-700/20 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-8 right-1/4 w-96 h-96 bg-purple-800/20 rounded-full blur-3xl animate-pulse-slow"></div>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          {/* left content */}
          <div className="space-y-6">
            <div>
              <div className="text-purple-400 font-medium mb-2 flex items-center gap-2">
                <Terminal size={18} />
                Hello World, I'm
              </div>

              <h1 className="text-5xl md:text-6xl font-black leading-tight tracking-tight text-white mb-4">
                Pratham{" "}
                <span className="bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                  Mehta
                </span>
              </h1>

              <div className="text-2xl md:text-3xl font-bold text-gray-300 mb-4">
                Full Stack Developer <span className="text-purple-400">+</span>{" "}
                Backend Engineer
              </div>

              <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
                I build production-ready web applications using{" "}
                <span className="text-purple-400 font-semibold">MERN</span> and{" "}
                <span className="text-purple-400 font-semibold">
                  Spring Boot
                </span>
                . Focused on clean APIs, scalable architectures, and
                DevOps-friendly deployments.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:mehtapratham2005@gmail.com"
                className="group inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg text-white font-medium hover:from-purple-700 hover:to-purple-800 shadow transition"
              >
                <Mail
                  size={18}
                  className="group-hover:rotate-12 transition-transform"
                />
                Email Me
              </a>

              <button
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-purple-900 font-bold hover:bg-gray-100 shadow transition"
              >
                <Code2
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
                View Projects
              </button>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <a
                href="https://github.com/Pratham-Mehta07"
                aria-label="GitHub"
                className="group p-3 rounded-lg bg-purple-900/20 border border-purple-800/30 hover:border-purple-600/50 transition"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/mehtapratham05"
                aria-label="LinkedIn"
                className="group p-3 rounded-lg bg-purple-900/20 border border-purple-800/30 hover:border-purple-600/50 transition"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:mehtapratham2005@gmail.com"
                aria-label="Email"
                className="group p-3 rounded-lg bg-purple-900/20 border border-purple-800/30 hover:border-purple-600/50 transition"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* right mock terminal card (keeps original vibe) */}
          <div className="hidden md:block relative">
            <div className="absolute -top-10 -left-10 w-72 h-72 bg-gradient-to-br from-purple-600/30 to-purple-900/30 rounded-3xl blur-2xl"></div>

            <div className="relative bg-gradient-to-br from-purple-950/50 to-black border border-purple-800/30 rounded-2xl p-8 backdrop-blur-xl shadow-2xl shadow-purple-900/50">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-purple-800/30">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-4 text-xs text-gray-500 font-mono">
                  developer.js
                </span>
              </div>

              <div className="font-mono text-sm space-y-3">
                <div className="flex">
                  <span className="text-gray-600 mr-4">1</span>
                  <span className="text-purple-400">const</span>
                  <span className="text-white ml-2">developer</span>
                  <span className="text-gray-400 ml-2">=</span>
                  <span className="text-yellow-400 ml-2">{"{"}</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4">2</span>
                  <span className="ml-6 text-blue-400">name:</span>
                  <span className="text-green-400 ml-2">"Pratham Mehta"</span>
                  <span className="text-gray-400">,</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4">3</span>
                  <span className="ml-6 text-blue-400">role:</span>
                  <span className="text-green-400 ml-2">"Full Stack Dev"</span>
                  <span className="text-gray-400">,</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4">4</span>
                  <span className="ml-6 text-blue-400">skills:</span>
                  <span className="text-yellow-400 ml-2">
                    ['MERN','Spring']
                  </span>
                  <span className="text-gray-400">,</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4">5</span>
                  <span className="text-blue-400 ml-6">learning:</span>
                  <span className="text-green-400 ml-2">"Microservices"</span>
                  <span className="text-gray-400">,</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4">6</span>
                  <span className="text-yellow-400">{"}"}</span>
                  <span className="text-gray-400">;</span>
                </div>
                <div className="flex mt-4">
                  <span className="text-gray-600 mr-4">7</span>
                  <span className="text-gray-500">
                    // Let's build great systems
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute -right-4 top-20 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl px-4 py-2 shadow-xl animate-bounce">
              <div className="text-xs text-white font-bold">MERN Stack</div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
          <div className="flex flex-col items-center gap-2 text-purple-400">
            <span className="text-xs font-medium">Scroll Down</span>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <section
        id="about"
        className="py-24 bg-gradient-to-b from-black via-purple-950/10 to-black relative"
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-xl bg-purple-600/20 border border-purple-500/30 shadow">
              <User size={28} className="text-purple-400" />
            </div>
            <h2 className="text-4xl font-bold text-white">About Me</h2>
          </div>

          <div className="bg-gradient-to-br from-purple-950/30 to-black border border-purple-900/30 rounded-2xl p-8 backdrop-blur-sm shadow-lg">
            <p className="text-lg text-gray-300 leading-relaxed">
              I build backend-first, devops-aware applications using the MERN
              stack and Spring Boot. I enjoy designing clean APIs, robust data
              models, and CI/CD pipelines.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mt-4">
              Currently learning microservices patterns, container
              orchestration, and cloud deployments to design resilient
              distributed systems.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              <span className="px-4 py-2 bg-purple-900/40 border border-purple-700/40 rounded-full text-sm text-purple-300">
                Problem Solver
              </span>
              <span className="px-4 py-2 bg-purple-900/40 border border-purple-700/40 rounded-full text-sm text-purple-300">
                API Design
              </span>
              <span className="px-4 py-2 bg-purple-900/40 border border-purple-700/40 rounded-full text-sm text-purple-300">
                Cloud Curious
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="py-24 bg-gradient-to-b from-black via-purple-950/10 to-black relative"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-xl bg-purple-600/20 border border-purple-500/30 shadow">
              <Code2 size={28} className="text-purple-400" />
            </div>
            <h2 className="text-4xl font-bold text-white">Featured Projects</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((p, i) => (
              <motion.div
                key={p.title}
                whileHover={{ scale: 1.02 }}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group bg-gradient-to-br from-purple-950/40 to-black rounded-2xl p-6 border border-purple-900/30 hover:border-purple-700/50 shadow-lg hover:shadow-2xl transition"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2 rounded-lg bg-purple-600/20 border border-purple-500/30">
                    <Code2 size={20} className="text-purple-400" />
                  </div>

                  <div className="flex gap-2">
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-purple-900/30 hover:bg-purple-800/50 transition"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M14 3h7v7"></path>
                          <path d="M10 14L21 3"></path>
                        </svg>
                      </a>
                    )}
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-purple-900/30 hover:bg-purple-800/50 transition"
                      >
                        <Github size={16} />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300">
                  {p.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{p.desc}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-purple-900/30 border border-purple-800/30 text-purple-300 text-xs rounded-lg"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={p.repo || p.live || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-purple-400 hover:text-purple-200"
                >
                  View Project →
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS with animated design (blobs + orbit icons + fade-in cards) */}
      {/* <section id="skills" className="py-32 bg-black relative overflow-hidden">
        {/* animated blobs */}
      {/* <div className="absolute top-16 left-10 w-96 h-96 bg-purple-700/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-8 right-12 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl animate-pulse-slow" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600/20 to-purple-800/20 border border-purple-500/30 text-purple-300 text-sm mb-6">
              <Sparkles size={18} />
              <span className="font-semibold">Core Stack</span>
            </div>
            <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-purple-400 mb-4">
              Skills & Technologies
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Tools and frameworks I use regularly — from frontend to backend,
              and devops basics.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {skills.map((s, idx) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group relative bg-gradient-to-br from-purple-950/60 via-purple-900/30 to-black rounded-2xl p-5 border border-purple-800/40 backdrop-blur-xl shadow-lg hover:-translate-y-2 hover:shadow-purple-900/40 transition"
              >
                <div className="flex flex-col items-center justify-center space-y-3">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600 to-purple-800 p-3 flex items-center justify-center text-2xl">
                    {s.icon}
                  </div>
                  <div className="text-sm font-bold text-gray-200 group-hover:text-white">
                    {s.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* CONTACT */}
      <section
        id="contact"
        className="py-28 bg-gradient-to-b from-black via-purple-950/10 to-black relative"
      >
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600/20 to-purple-800/20 border border-purple-500/30 text-purple-300 text-sm mb-8">
            <Mail size={18} />
            <span className="font-semibold">Let’s Connect</span>
          </div>

          <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-purple-400 mb-6">
            Get In Touch
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-10">
            Open to collaboration, internships, and full-time roles. I enjoy
            building backend-driven web platforms and learning cloud-native
            patterns.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="mailto:mehtapratham2005@gmail.com"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg text-white font-medium hover:from-purple-700 hover:to-purple-800 shadow"
            >
              <Mail
                size={18}
                className="group-hover:rotate-12 transition-transform"
              />{" "}
              Email Me
            </a>
            <a
              href="https://www.linkedin.com/in/mehtapratham05"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3 border-2 border-purple-500/50 rounded-lg text-purple-300 font-medium hover:bg-purple-600/20 transition"
            >
              <Linkedin size={18} /> LinkedIn
            </a>
            <a
              href="https://github.com/Pratham-Mehta07"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3 border-2 border-purple-500/50 rounded-lg text-purple-300 font-medium hover:bg-purple-600/20 transition"
            >
              <Github size={18} /> GitHub
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 bg-black border-t border-purple-900/30 text-center">
        <div className="text-gray-400 text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="text-purple-400 font-semibold">Pratham Mehta</span>.
          Crafted with ❤️ using React & Tailwind CSS.
        </div>
      </footer>

      {/* Inline keyframes for subtle animations */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 0.22; }
          50% { transform: scale(1.08); opacity: 0.36; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }
        @keyframes gridMove {
          0% { background-position: 0 0, 0 0; }
          100% { background-position: 40px 40px, 40px 40px; }
        }
        .animate-grid {
          animation: gridMove 10s linear infinite;
        }
      `}</style>
    </div>
  );
}
