// // App.jsx
// import React, { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import {
//   Github,
//   Linkedin,
//   Mail,
//   Code2,
//   Terminal,
//   Sparkles,
//   User,
// } from "lucide-react";
// import {
//   SiJavascript,
//   SiReact,
//   SiNodedotjs,
//   SiMongodb,
//   SiExpress,
//   SiSpringboot,
//   SiPython,
//   SiMysql,
//   SiPostgresql,
//   SiDocker,
//   SiGit,
//   SiGithubactions,
// } from "react-icons/si";
// import {
//   FaReact,
//   FaNodeJs,
//   FaJava,
//   FaAws,
//   FaBars,
//   FaTimes,
// } from "react-icons/fa";
// import "./index.css"; // keep your existing CSS if any

// export default function App() {
//   // scroll spy active link
//   const [active, setActive] = useState("home");
//   const [navOpen, setNavOpen] = useState(false);

//   // mouse parallax for subtle depth on hero (optional)
//   const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     const onScroll = () => {
//       const sections = ["home", "about", "skills", "projects", "contact"];
//       const now = sections.find((id) => {
//         const el = document.getElementById(id);
//         if (!el) return false;
//         const rect = el.getBoundingClientRect();
//         return rect.top <= 140 && rect.bottom >= 140;
//       });
//       if (now) setActive(now);
//     };
//     const onMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });

//     window.addEventListener("scroll", onScroll, { passive: true });
//     window.addEventListener("mousemove", onMouseMove, { passive: true });
//     onScroll();
//     return () => {
//       window.removeEventListener("scroll", onScroll);
//       window.removeEventListener("mousemove", onMouseMove);
//     };
//   }, []);

//   const scrollTo = (id) => {
//     const el = document.getElementById(id);
//     if (!el) return;
//     el.scrollIntoView({ behavior: "smooth", block: "start" });
//     setNavOpen(false);
//   };

//   const skills = [
//     { name: "JavaScript", icon: <SiJavascript /> },
//     { name: "React", icon: <SiReact /> },
//     { name: "Node.js", icon: <SiNodedotjs /> },
//     { name: "Express", icon: <SiExpress /> },
//     { name: "MongoDB", icon: <SiMongodb /> },
//     { name: "Spring Boot", icon: <SiSpringboot /> },
//     { name: "Java", icon: <FaJava /> },
//     { name: "Python", icon: <SiPython /> },
//     { name: "MySQL", icon: <SiMysql /> },
//     { name: "Postgres", icon: <SiPostgresql /> },
//     { name: "Docker", icon: <SiDocker /> },
//     { name: "Git", icon: <SiGit /> },
//     { name: "GitHub Actions", icon: <SiGithubactions /> },
//   ];

//   const projects = [
//     {
//       title: "SyncUp — Video Conferencing",
//       desc: "Real-time meetings using WebRTC + Socket.io. React front-end with a Node backend and session auth.",
//       tech: ["WebRTC", "Socket.io", "React", "Node.js"],
//       live: "https://syncup-wi6l.onrender.com/",
//       repo: "https://github.com/Pratham-Mehta07",
//     },
//     {
//       title: "NeerSetu — Groundwater Insights",
//       desc: "AI chatbot for groundwater datasets — LangChain + FastAPI backend, interactive data visualizations.",
//       tech: ["React", "FastAPI", "LangChain", "Chart.js"],
//       live: "https://neer-setu.vercel.app/",
//       repo: "https://github.com/Pratham-Mehta07",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-black text-gray-100 antialiased overflow-x-hidden">
//       {/* NAVBAR */}
//       <nav className="fixed w-full z-50 top-0 transition-all duration-300 bg-black/60 backdrop-blur-md border-b border-purple-900/20">
//         <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
//           <div
//             className="flex items-center gap-3 cursor-pointer"
//             onClick={() => scrollTo("home")}
//           >
//             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 flex items-center justify-center text-white shadow">
//               <Code2 size={18} />
//             </div>
//             <div>
//               <div className="text-lg font-bold text-white">Pratham Mehta</div>
//               <div className="text-xs text-purple-400">
//                 Full-Stack Developer
//               </div>
//             </div>
//           </div>

//           <div className="hidden md:flex items-center gap-8">
//             {["home", "about", "projects", "contact"].map((id) => (
//               <button
//                 key={id}
//                 onClick={() => scrollTo(id)}
//                 className={`text-sm font-medium transition relative ${
//                   active === id
//                     ? "text-purple-400"
//                     : "text-gray-300 hover:text-purple-400"
//                 }`}
//               >
//                 {id.charAt(0).toUpperCase() + id.slice(1)}
//                 {active === id && (
//                   <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-600 to-purple-400 rounded-full"></span>
//                 )}
//               </button>
//             ))}
//             <a
//               href="/Pratham_Mehta_Resume.pdf"
//               download="Pratham_Mehta_Resume.pdf"
//               className="text-sm px-5 py-2 rounded-lg border border-purple-500 text-purple-400 hover:bg-purple-600 hover:text-white transition"
//             >
//               Resume
//             </a>
//           </div>

//           <div className="md:hidden">
//             <button
//               onClick={() => setNavOpen(!navOpen)}
//               className="p-2 rounded-lg bg-purple-900/20 border border-purple-800/50 text-purple-300"
//             >
//               {navOpen ? <FaTimes /> : <FaBars />}
//             </button>
//           </div>
//         </div>

//         {navOpen && (
//           <div className="md:hidden px-6 pb-4 bg-black/95 border-t border-purple-900/30">
//             <div className="flex flex-col space-y-3 pt-4">
//               {["home", "about", "skills", "projects", "contact"].map((id) => (
//                 <button
//                   key={id}
//                   onClick={() => scrollTo(id)}
//                   className="text-left text-gray-200 font-medium py-2 hover:text-purple-400 transition"
//                 >
//                   {id.charAt(0).toUpperCase() + id.slice(1)}
//                 </button>
//               ))}
//               <a
//                 href="/Pratham_Mehta_Resume.pdf"
//                 download="Pratham_Mehta_Resume.pdf"
//                 className="text-sm px-5 py-2 rounded-lg border border-purple-500 text-purple-400 hover:bg-purple-600 hover:text-white transition"
//               >
//                 Resume
//               </a>
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* HERO — restored layout + animated subtle GRID behind */}
//       <header
//         id="home"
//         className="min-h-screen flex items-center pt-20 relative overflow-hidden"
//       >
//         {/* grid background */}
//         <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
//           <div
//             className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] animate-grid"
//             style={{ mixBlendMode: "overlay" }}
//           />
//         </div>

//         {/* subtle radial glows */}
//         <div className="absolute inset-0">
//           <div className="absolute top-8 left-1/4 w-80 h-80 bg-purple-700/20 rounded-full blur-3xl animate-pulse-slow"></div>
//           <div className="absolute bottom-8 right-1/4 w-96 h-96 bg-purple-800/20 rounded-full blur-3xl animate-pulse-slow"></div>
//         </div>

//         <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
//           {/* left content */}
//           <div className="space-y-6">
//             <div>
//               <div className="text-purple-400 font-medium mb-2 flex items-center gap-2">
//                 <Terminal size={18} />
//                 Hello World, I'm
//               </div>

//               <h1 className="text-5xl md:text-6xl font-black leading-tight tracking-tight text-white mb-4">
//                 Pratham{" "}
//                 <span className="bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
//                   Mehta
//                 </span>
//               </h1>

//               <div className="text-2xl md:text-3xl font-bold text-gray-300 mb-4">
//                 Full Stack Developer <span className="text-purple-400">+</span>{" "}
//                 Backend Engineer
//               </div>

//               <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
//                 I build production-ready web applications using{" "}
//                 <span className="text-purple-400 font-semibold">MERN</span> and{" "}
//                 <span className="text-purple-400 font-semibold">
//                   Spring Boot
//                 </span>
//                 . Focused on clean APIs, scalable architectures, and
//                 DevOps-friendly deployments.
//               </p>
//             </div>

//             <div className="flex flex-wrap gap-3">
//               <a
//                 href="mailto:mehtapratham2005@gmail.com"
//                 className="group inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg text-white font-medium hover:from-purple-700 hover:to-purple-800 shadow transition"
//               >
//                 <Mail
//                   size={18}
//                   className="group-hover:rotate-12 transition-transform"
//                 />
//                 Email Me
//               </a>

//               <button
//                 onClick={() => scrollTo("projects")}
//                 className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-purple-900 font-bold hover:bg-gray-100 shadow transition"
//               >
//                 <Code2
//                   size={18}
//                   className="group-hover:translate-x-1 transition-transform"
//                 />
//                 View Projects
//               </button>
//             </div>

//             <div className="flex items-center gap-4 pt-4">
//               <a
//                 href="https://github.com/Pratham-Mehta07"
//                 aria-label="GitHub"
//                 className="group p-3 rounded-lg bg-purple-900/20 border border-purple-800/30 hover:border-purple-600/50 transition"
//               >
//                 <Github size={20} />
//               </a>
//               <a
//                 href="https://www.linkedin.com/in/mehtapratham05"
//                 aria-label="LinkedIn"
//                 className="group p-3 rounded-lg bg-purple-900/20 border border-purple-800/30 hover:border-purple-600/50 transition"
//               >
//                 <Linkedin size={20} />
//               </a>
//               <a
//                 href="mailto:mehtapratham2005@gmail.com"
//                 aria-label="Email"
//                 className="group p-3 rounded-lg bg-purple-900/20 border border-purple-800/30 hover:border-purple-600/50 transition"
//               >
//                 <Mail size={20} />
//               </a>
//             </div>
//           </div>

//           {/* right mock terminal card (keeps original vibe) */}
//           <div className="hidden md:block relative">
//             <div className="absolute -top-10 -left-10 w-72 h-72 bg-gradient-to-br from-purple-600/30 to-purple-900/30 rounded-3xl blur-2xl"></div>

//             <div className="relative bg-gradient-to-br from-purple-950/50 to-black border border-purple-800/30 rounded-2xl p-8 backdrop-blur-xl shadow-2xl shadow-purple-900/50">
//               <div className="flex items-center gap-2 mb-6 pb-4 border-b border-purple-800/30">
//                 <div className="w-3 h-3 rounded-full bg-red-500"></div>
//                 <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
//                 <div className="w-3 h-3 rounded-full bg-green-500"></div>
//                 <span className="ml-4 text-xs text-gray-500 font-mono">
//                   developer.js
//                 </span>
//               </div>

//               <div className="font-mono text-sm space-y-3">
//                 <div className="flex">
//                   <span className="text-gray-600 mr-4">1</span>
//                   <span className="text-purple-400">const</span>
//                   <span className="text-white ml-2">developer</span>
//                   <span className="text-gray-400 ml-2">=</span>
//                   <span className="text-yellow-400 ml-2">{"{"}</span>
//                 </div>
//                 <div className="flex">
//                   <span className="text-gray-600 mr-4">2</span>
//                   <span className="ml-6 text-blue-400">name:</span>
//                   <span className="text-green-400 ml-2">"Pratham Mehta"</span>
//                   <span className="text-gray-400">,</span>
//                 </div>
//                 <div className="flex">
//                   <span className="text-gray-600 mr-4">3</span>
//                   <span className="ml-6 text-blue-400">role:</span>
//                   <span className="text-green-400 ml-2">"Full Stack Dev"</span>
//                   <span className="text-gray-400">,</span>
//                 </div>
//                 <div className="flex">
//                   <span className="text-gray-600 mr-4">4</span>
//                   <span className="ml-6 text-blue-400">skills:</span>
//                   <span className="text-yellow-400 ml-2">
//                     ['MERN','Spring']
//                   </span>
//                   <span className="text-gray-400">,</span>
//                 </div>
//                 <div className="flex">
//                   <span className="text-gray-600 mr-4">5</span>
//                   <span className="text-blue-400 ml-6">learning:</span>
//                   <span className="text-green-400 ml-2">"Microservices"</span>
//                   <span className="text-gray-400">,</span>
//                 </div>
//                 <div className="flex">
//                   <span className="text-gray-600 mr-4">6</span>
//                   <span className="text-yellow-400">{"}"}</span>
//                   <span className="text-gray-400">;</span>
//                 </div>
//                 <div className="flex mt-4">
//                   <span className="text-gray-600 mr-4">7</span>
//                   <span className="text-gray-500">
//                     // Let's build great systems
//                   </span>
//                 </div>
//               </div>
//             </div>

//             <div className="absolute -right-4 top-20 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl px-4 py-2 shadow-xl animate-bounce">
//               <div className="text-xs text-white font-bold">MERN Stack</div>
//             </div>
//           </div>
//         </div>

//         <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
//           <div className="flex flex-col items-center gap-2 text-purple-400">
//             <span className="text-xs font-medium">Scroll Down</span>
//             <svg
//               width="24"
//               height="24"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//             >
//               <path d="M12 5v14M19 12l-7 7-7-7" />
//             </svg>
//           </div>
//         </div>
//       </header>

//       {/* ABOUT */}
//       <section
//         id="about"
//         className="py-24 bg-gradient-to-b from-black via-purple-950/10 to-black relative"
//       >
//         <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

//         <div className="max-w-4xl mx-auto px-6 relative z-10">
//           <div className="flex items-center gap-4 mb-8">
//             <div className="p-3 rounded-xl bg-purple-600/20 border border-purple-500/30 shadow">
//               <User size={28} className="text-purple-400" />
//             </div>
//             <h2 className="text-4xl font-bold text-white">About Me</h2>
//           </div>

//           <div className="bg-gradient-to-br from-purple-950/30 to-black border border-purple-900/30 rounded-2xl p-8 backdrop-blur-sm shadow-lg">
//             <p className="text-lg text-gray-300 leading-relaxed">
//               I build backend-first, devops-aware applications using the MERN
//               stack and Spring Boot. I enjoy designing clean APIs, robust data
//               models, and CI/CD pipelines.
//             </p>
//             <p className="text-lg text-gray-300 leading-relaxed mt-4">
//               Currently learning microservices patterns, container
//               orchestration, and cloud deployments to design resilient
//               distributed systems.
//             </p>
//             <div className="flex flex-wrap gap-3 pt-4">
//               <span className="px-4 py-2 bg-purple-900/40 border border-purple-700/40 rounded-full text-sm text-purple-300">
//                 Problem Solver
//               </span>
//               <span className="px-4 py-2 bg-purple-900/40 border border-purple-700/40 rounded-full text-sm text-purple-300">
//                 API Design
//               </span>
//               <span className="px-4 py-2 bg-purple-900/40 border border-purple-700/40 rounded-full text-sm text-purple-300">
//                 Cloud Curious
//               </span>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* PROJECTS */}
//       <section
//         id="projects"
//         className="py-24 bg-gradient-to-b from-black via-purple-950/10 to-black relative"
//       >
//         <div className="max-w-6xl mx-auto px-6">
//           <div className="flex items-center gap-4 mb-8">
//             <div className="p-3 rounded-xl bg-purple-600/20 border border-purple-500/30 shadow">
//               <Code2 size={28} className="text-purple-400" />
//             </div>
//             <h2 className="text-4xl font-bold text-white">Featured Projects</h2>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {projects.map((p, i) => (
//               <motion.div
//                 key={p.title}
//                 whileHover={{ scale: 1.02 }}
//                 initial={{ opacity: 0, y: 12 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.06 }}
//                 className="group bg-gradient-to-br from-purple-950/40 to-black rounded-2xl p-6 border border-purple-900/30 hover:border-purple-700/50 shadow-lg hover:shadow-2xl transition"
//               >
//                 <div className="flex items-start justify-between mb-4">
//                   <div className="p-2 rounded-lg bg-purple-600/20 border border-purple-500/30">
//                     <Code2 size={20} className="text-purple-400" />
//                   </div>

//                   <div className="flex gap-2">
//                     {p.live && (
//                       <a
//                         href={p.live}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="p-2 rounded-lg bg-purple-900/30 hover:bg-purple-800/50 transition"
//                       >
//                         <svg
//                           width="16"
//                           height="16"
//                           viewBox="0 0 24 24"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="2"
//                         >
//                           <path d="M14 3h7v7"></path>
//                           <path d="M10 14L21 3"></path>
//                         </svg>
//                       </a>
//                     )}
//                     {p.repo && (
//                       <a
//                         href={p.repo}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="p-2 rounded-lg bg-purple-900/30 hover:bg-purple-800/50 transition"
//                       >
//                         <Github size={16} />
//                       </a>
//                     )}
//                   </div>
//                 </div>

//                 <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300">
//                   {p.title}
//                 </h3>
//                 <p className="text-gray-400 text-sm mb-4">{p.desc}</p>

//                 <div className="flex flex-wrap gap-2 mb-4">
//                   {p.tech.map((t) => (
//                     <span
//                       key={t}
//                       className="px-3 py-1 bg-purple-900/30 border border-purple-800/30 text-purple-300 text-xs rounded-lg"
//                     >
//                       {t}
//                     </span>
//                   ))}
//                 </div>

//                 <a
//                   href={p.repo || p.live || "#"}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="text-sm font-semibold text-purple-400 hover:text-purple-200"
//                 >
//                   View Project →
//                 </a>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* SKILLS with animated design (blobs + orbit icons + fade-in cards) */}
//       {/* <section id="skills" className="py-32 bg-black relative overflow-hidden">
//         {/* animated blobs */}
//       {/* <div className="absolute top-16 left-10 w-96 h-96 bg-purple-700/20 rounded-full blur-3xl animate-pulse-slow" />
//         <div className="absolute bottom-8 right-12 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl animate-pulse-slow" />

//         <div className="relative z-10 max-w-6xl mx-auto px-6">
//           <div className="text-center mb-12">
//             <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600/20 to-purple-800/20 border border-purple-500/30 text-purple-300 text-sm mb-6">
//               <Sparkles size={18} />
//               <span className="font-semibold">Core Stack</span>
//             </div>
//             <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-purple-400 mb-4">
//               Skills & Technologies
//             </h2>
//             <p className="text-gray-400 max-w-2xl mx-auto">
//               Tools and frameworks I use regularly — from frontend to backend,
//               and devops basics.
//             </p>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
//             {skills.map((s, idx) => (
//               <motion.div
//                 key={s.name}
//                 initial={{ opacity: 0, y: 10 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: idx * 0.05 }}
//                 className="group relative bg-gradient-to-br from-purple-950/60 via-purple-900/30 to-black rounded-2xl p-5 border border-purple-800/40 backdrop-blur-xl shadow-lg hover:-translate-y-2 hover:shadow-purple-900/40 transition"
//               >
//                 <div className="flex flex-col items-center justify-center space-y-3">
//                   <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600 to-purple-800 p-3 flex items-center justify-center text-2xl">
//                     {s.icon}
//                   </div>
//                   <div className="text-sm font-bold text-gray-200 group-hover:text-white">
//                     {s.name}
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section> */}

//       {/* CONTACT */}
//       <section
//         id="contact"
//         className="py-28 bg-gradient-to-b from-black via-purple-950/10 to-black relative"
//       >
//         <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
//           <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600/20 to-purple-800/20 border border-purple-500/30 text-purple-300 text-sm mb-8">
//             <Mail size={18} />
//             <span className="font-semibold">Let’s Connect</span>
//           </div>

//           <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-purple-400 mb-6">
//             Get In Touch
//           </h2>
//           <p className="text-gray-400 text-lg leading-relaxed mb-10">
//             Open to collaboration, internships, and full-time roles. I enjoy
//             building backend-driven web platforms and learning cloud-native
//             patterns.
//           </p>

//           <div className="flex flex-wrap justify-center gap-6">
//             <a
//               href="mailto:mehtapratham2005@gmail.com"
//               className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg text-white font-medium hover:from-purple-700 hover:to-purple-800 shadow"
//             >
//               <Mail
//                 size={18}
//                 className="group-hover:rotate-12 transition-transform"
//               />{" "}
//               Email Me
//             </a>
//             <a
//               href="https://www.linkedin.com/in/mehtapratham05"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="group inline-flex items-center gap-2 px-6 py-3 border-2 border-purple-500/50 rounded-lg text-purple-300 font-medium hover:bg-purple-600/20 transition"
//             >
//               <Linkedin size={18} /> LinkedIn
//             </a>
//             <a
//               href="https://github.com/Pratham-Mehta07"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="group inline-flex items-center gap-2 px-6 py-3 border-2 border-purple-500/50 rounded-lg text-purple-300 font-medium hover:bg-purple-600/20 transition"
//             >
//               <Github size={18} /> GitHub
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer className="py-10 bg-black border-t border-purple-900/30 text-center">
//         <div className="text-gray-400 text-sm">
//           © {new Date().getFullYear()}{" "}
//           <span className="text-purple-400 font-semibold">Pratham Mehta</span>.
//           Crafted with ❤️ using React & Tailwind CSS.
//         </div>
//       </footer>

//       {/* Inline keyframes for subtle animations */}
//       <style>{`
//         @keyframes pulse-slow {
//           0%, 100% { transform: scale(1); opacity: 0.22; }
//           50% { transform: scale(1.08); opacity: 0.36; }
//         }
//         .animate-pulse-slow {
//           animation: pulse-slow 6s ease-in-out infinite;
//         }
//         @keyframes gridMove {
//           0% { background-position: 0 0, 0 0; }
//           100% { background-position: 40px 40px, 40px 40px; }
//         }
//         .animate-grid {
//           animation: gridMove 10s linear infinite;
//         }
//       `}</style>
//     </div>
//   );
// }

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
import { FaJava, FaBars, FaTimes } from "react-icons/fa";
import "./index.css";

export default function App() {
  // scroll spy active link
  const [active, setActive] = useState("cover");
  const [navOpen, setNavOpen] = useState(false);

  // mouse parallax for subtle depth on hero (optional)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const sections = [
        "cover",
        "toc",
        "intro",
        "resume",
        "interdisciplinary",
        "advanced-skills",
        "leadership",
        "ethics",
        "future",
        "conclusion",
        "testimonials",
        "projects",
        "contact",
      ];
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

  // Projects pulled / adapted from resume (added Employee Payroll project)
  const projects = [
    {
      title: "NeerSetu — AI-Driven Chatbot for Groundwater (INGRES)",
      overview:
        "AI chatbot providing real-time insights and visualizations from groundwater datasets (INGRES). Natural language querying, CSV agents and dynamic charts for quick, explainable insights.",
      objectives: [
        "Make groundwater data accessible to non-experts",
        "Provide interactive visualizations and recommendations",
      ],
      methodologies: ["LangChain", "FastAPI", "React", "Pandas", "Chart.js"],
      outcomes:
        "Dashboard + conversational interface with automated CSV analysis; reduced query-to-insight latency and used by demo users in a symposium.",
      visuals: "Interactive charts, conversation screenshots, code snippets",
      publications: "Symposium poster & technical write-up (PDF)",
      challenges:
        "Aligning noisy sensor data with natural language — solved using cleaning pipelines and retrieval-augmented generation.",
      repo: "https://github.com/Pratham-Mehta07/neersetu",
      live: "https://neer-setu.vercel.app/",
    },
    {
      title: "SyncUp — Video Conferencing App",
      overview:
        "Real-time multi-party video conferencing built with WebRTC, Socket.io and a Node backend. Includes room codes, chat, and recording support.",
      objectives: [
        "Provide low-latency peer-to-peer and group calls",
        "Enable session persistence and smooth UX on mobile/desktop",
      ],
      methodologies: ["WebRTC", "Socket.io", "React", "Node.js", "MongoDB"],
      outcomes:
        "Responsive UI, secure meeting rooms and a prototype that supports multi-user calls and recording.",
      visuals: "Live demo, UI screenshots",
      publications: "Project demo & README architecture diagrams",
      challenges:
        "NAT traversal and scaling signalling — addressed with TURN fallback and horizontal signalling services.",
      repo: "https://github.com/Pratham-Mehta07",
      live: "https://syncup-wi6l.onrender.com/",
    },
    {
      title: "Employee Payroll System — Hibernate + Spring Boot",
      overview:
        "RESTful Employee Payroll Management System using Spring Boot, Hibernate (JPA) and MySQL with DTOs and layered architecture.",
      objectives: [
        "Provide CRUD payroll operations with secure endpoints",
        "Demonstrate clean layered design and DB mapping with Hibernate",
      ],
      methodologies: ["Java", "Spring Boot", "Hibernate", "MySQL", "Postman"],
      outcomes:
        "CRUD API, DTO-based mapping with ModelMapper, and documented endpoints tested via Postman.",
      visuals: "API collection & entity-relationship diagram",
      publications: "Project README & demo (video/pdf)",
      challenges:
        "Ensuring consistent entity mapping and validating edge cases — solved with structured DTOs and unit tests.",
      repo: "https://github.com/Pratham-Mehta07/employee-payroll",
      live: "#",
    },
  ];

  // Primary contact info from resume
  const EMAIL = "mehtapratham2005@gmail.com";
  const PHONE = "+91 7201997431";
  const GITHUB = "https://github.com/Pratham-Mehta07";
  const LINKEDIN = "https://www.linkedin.com/in/mehtapratham05";
  const PORTFOLIO = "https://pratham-mehta-portfolio.onrender.com/";

  return (
    <div className="min-h-screen bg-black text-gray-100 antialiased overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed w-full z-50 top-0 transition-all duration-300 bg-black/60 backdrop-blur-md border-b border-purple-900/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => scrollTo("cover")}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 flex items-center justify-center text-white shadow">
              <Code2 size={18} />
            </div>
            <div>
              <div className="text-lg font-bold text-white">Pratham Mehta</div>
              <div className="text-xs text-purple-400">B.Tech — CSE (PDPU)</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {[
              "cover",
              "toc",
              "intro",
              "resume",
              "interdisciplinary",
              "advanced-skills",
              "leadership",
              "ethics",
              "future",
              "conclusion",
              "projects",
              "testimonials",
              "contact",
            ].map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`text-sm font-medium transition relative ${
                  active === id
                    ? "text-purple-400"
                    : "text-gray-300 hover:text-purple-400"
                }`}
              >
                {id
                  .split("-")
                  .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
                  .join(" ")}
                {active === id && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-600 to-purple-400 rounded-full"></span>
                )}
              </button>
            ))}

            <a
              href="/Pratham_Mehta_Resume.pdf"
              download="Pratham_Mehta_Resume.pdf"
              className="text-sm px-4 py-2 rounded-lg border border-purple-500 text-purple-400 hover:bg-purple-600 hover:text-white transition"
            >
              Download Resume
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
              {[
                "cover",
                "toc",
                "intro",
                "resume",
                "interdisciplinary",
                "advanced-skills",
                "leadership",
                "ethics",
                "future",
                "conclusion",
                "projects",
                "testimonials",
                "contact",
              ].map((id) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="text-left text-gray-200 font-medium py-2 hover:text-purple-400 transition"
                >
                  {id
                    .split("-")
                    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
                    .join(" ")}
                </button>
              ))}
              <a
                href="/Pratham_Mehta_Resume.pdf"
                download="Pratham_Mehta_Resume.pdf"
                className="text-sm px-5 py-2 rounded-lg border border-purple-500 text-purple-400 hover:bg-purple-600 hover:text-white transition"
              >
                Download Resume
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* COVER PAGE */}
      <header
        id="cover"
        className="min-h-screen flex items-center pt-20 relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <div className="text-purple-400 font-medium mb-2 flex items-center gap-2">
              <Terminal size={18} />
              Academic Portfolio
            </div>

            <h1 className="text-5xl md:text-6xl font-black leading-tight tracking-tight text-white mb-2">
              Pratham <span className="text-purple-400">Mehta</span>
            </h1>

            <div className="text-2xl md:text-3xl font-bold text-gray-300 mb-4">
              B.Tech (Computer Engineering) — Pandit Deendayal Energy University
            </div>

            <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
              Tagline:{" "}
              <span className="text-purple-400 font-semibold">
                "Learning by building — connecting ideas, data, and people."
              </span>
            </p>

            <div className="flex gap-4 items-center pt-4">
              <img
                src="/dp.jpg"
                alt="Professional"
                className="w-32 h-32 object-cover rounded-lg border border-purple-800/40 shadow-lg"
              />

              <div className="text-sm text-gray-300">
                <div className="font-semibold">Pratham Mehta</div>
                <div>B.Tech — Computer Engineering</div>
                <div>Pandit Deendayal Energy University (PDPU)</div>
                <div>Aug 2023 — May 2027 · CGPA: 8.88/10</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href="/Pratham_Mehta_Resume.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg text-white font-medium hover:from-purple-700 hover:to-purple-800 shadow transition"
              >
                <Sparkles size={18} />
                Download Full Resume (PDF)
              </a>

              <a
                href={PORTFOLIO}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-lg bg-white text-purple-900 font-bold hover:bg-gray-100 shadow transition inline-flex items-center gap-2"
              >
                View Live Portfolio
              </a>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <a
                href={GITHUB}
                aria-label="GitHub"
                target="_blank"
                rel="noreferrer"
                className="group p-3 rounded-lg bg-purple-900/20 border border-purple-800/30 hover:border-purple-600/50 transition"
              >
                <Github size={20} />
              </a>
              <a
                href={LINKEDIN}
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
                className="group p-3 rounded-lg bg-purple-900/20 border border-purple-800/30 hover:border-purple-600/50 transition"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                aria-label="Email"
                className="group p-3 rounded-lg bg-purple-900/20 border border-purple-800/30 hover:border-purple-600/50 transition"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-950/50 to-black border border-purple-800/30 rounded-2xl p-6 backdrop-blur-xl shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
            <ul className="text-gray-300 space-y-3">
              <li>
                <button
                  onClick={() => scrollTo("resume")}
                  className="underline"
                >
                  Resume / CV
                </button>
              </li>
              <li>
                <a
                  href={PORTFOLIO}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  Live Portfolio
                </a>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("interdisciplinary")}
                  className="underline"
                >
                  Interdisciplinary Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("advanced-skills")}
                  className="underline"
                >
                  Advanced Skills
                </button>
              </li>
            </ul>
          </div>
        </div>
      </header>

      {/* TABLE OF CONTENTS */}
      <section
        id="toc"
        className="py-14 bg-gradient-to-b from-black via-purple-950/5 to-black"
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-4">
            Table of Contents
          </h2>
          <ol className="list-decimal list-inside text-gray-300 space-y-2">
            <li>
              <button onClick={() => scrollTo("cover")} className="underline">
                Cover Page
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo("intro")} className="underline">
                Introduction & Learning Philosophy
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo("resume")} className="underline">
                Resume / CV
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollTo("interdisciplinary")}
                className="underline"
              >
                Interdisciplinary Projects & Research
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollTo("advanced-skills")}
                className="underline"
              >
                Advanced Skills & Artifacts
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollTo("leadership")}
                className="underline"
              >
                Leadership & TA Experience
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo("ethics")} className="underline">
                Ethics & Global Awareness
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo("future")} className="underline">
                Future Aspirations
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollTo("testimonials")}
                className="underline"
              >
                Testimonials
              </button>
            </li>
          </ol>
        </div>
      </section>

      {/* INTRODUCTION & LEARNING PHILOSOPHY */}
      <section id="intro" className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-4">
            Introduction & Learning Philosophy
          </h2>
          <div className="bg-gradient-to-br from-purple-950/30 to-black border border-purple-900/30 rounded-2xl p-6">
            <p className="text-gray-300 leading-relaxed mb-4">
              My academic journey blends hands-on building with reflective
              learning. I value curiosity, disciplined practice, and
              cross-disciplinary collaboration. I treat each project as an
              opportunity to connect theory with application — whether applying
              DSA to backend systems or designing reproducible data pipelines
              for environmental research.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Core values: intellectual humility, reproducibility and ethical
              responsibility. Technical skills are amplified by communication,
              domain knowledge and social impact awareness.
            </p>
          </div>
        </div>
      </section>

      {/* RESUME / CV */}
      <section
        id="resume"
        className="py-20 bg-gradient-to-b from-black via-purple-950/5 to-black"
      >
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-6">Resume / CV</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-purple-950/20 to-black border border-purple-900/30 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">
                Education
              </h3>
              <div className="text-gray-300 text-sm space-y-3">
                <div>
                  <div className="font-semibold">
                    B.Tech, Computer Engineering
                  </div>
                  <div>
                    Pandit Deendayal Energy University, Gandhinagar — Aug 2023 –
                    May 2027
                  </div>
                  <div>
                    CGPA: 8.88 / Relevant coursework: Data Structures,
                    Databases, ML, Computer Networks
                  </div>
                </div>

                <div className="mt-4">
                  <div className="font-semibold">
                    Bright Day School — Class XII
                  </div>
                  <div>Vadodara — May 2023 · 93.10 percentile</div>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-white mt-6 mb-3">
                Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s.name}
                    className="px-3 py-1 bg-purple-900/30 rounded-full text-purple-300 text-xs"
                  >
                    {s.name}
                  </span>
                ))}
              </div>

              <h3 className="text-xl font-semibold text-white mt-6 mb-3">
                Soft Skills
              </h3>
              <div className="text-gray-300">
                Problem Solving · Communication · Collaboration · Technical
                Writing · Mentoring
              </div>
            </div>

            {/* <div className="bg-gradient-to-br from-purple-950/20 to-black border border-purple-900/30 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">
                Experience & Projects
              </h3>
              <div className="text-gray-300 text-sm">
                <div className="font-semibold">
                  NeerSetu — AI Chatbot & Dashboard
                </div>
                <div className="mb-2">
                  React, FastAPI, LangChain, Python (Pandas), Chart.js — Live
                  demo + repo
                </div>

                <div className="font-semibold mt-3">
                  SyncUp — Video Conferencing
                </div>
                <div className="mb-2">
                  React, WebRTC, Socket.io, Node.js, MongoDB — Live demo + repo
                </div>

                <div className="font-semibold mt-3">
                  Employee Payroll System
                </div>
                <div className="mb-2">
                  Java, Spring Boot, Hibernate, MySQL — RESTful CRUD API
                </div>
              </div>

              <h3 className="text-xl font-semibold text-white mt-6 mb-3">
                Certifications & Awards
              </h3>
              <ul className="list-disc list-inside text-gray-300">
                <li>Coursera: ML Foundations (2024)</li>
                <li>Hackathon Winner — CityHack (2023)</li>
                <li>Institute Scholarship for Academic Excellence (PDPU)</li>
              </ul>

              <h3 className="text-xl font-semibold text-white mt-6 mb-3">
                Achievements
              </h3>
              <div className="text-gray-300 text-sm">
                <ul className="list-disc list-inside">
                  <li>
                    Smart India Hackathon 2025 — Cleared institutional round
                    (selected from 93 teams).
                  </li>
                  <li>
                    150+ problems solved across LeetCode, Codeforces and GfG
                    (strengthened DSA).
                  </li>
                </ul>
              </div>

              <h3 className="text-xl font-semibold text-white mt-6 mb-3">
                Volunteer & Co-curricular
              </h3>
              <div className="text-gray-300 text-sm">
                <ul className="list-disc list-inside">
                  <li>Teaching Assistant — Data Structures (2024)</li>
                  <li>
                    Environmental Club — Sensor deployments for UrbanHeat study
                  </li>
                  <li>Treasurer — Cubing Club (PDPU)</li>
                </ul>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* INTERDISCIPLINARY PROJECTS & RESEARCH */}
      <section id="interdisciplinary" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-6">
            Projects & Research
          </h2>

          <div className="grid md:grid-cols-1 gap-6">
            {projects.map((p) => (
              <div
                key={p.title}
                className="bg-gradient-to-br from-purple-950/20 to-black border border-purple-900/30 rounded-2xl p-6"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{p.title}</h3>
                    <p className="text-gray-300 mt-2">{p.overview}</p>
                    <div className="mt-3 text-sm text-purple-300 font-semibold">
                      Objectives
                    </div>
                    <ul className="list-disc list-inside text-gray-300">
                      {p.objectives.map((o, i) => (
                        <li key={i}>{o}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 grid md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-purple-300 font-semibold">
                      Methodologies
                    </div>
                    <div className="text-gray-300 text-sm">
                      {p.methodologies.join(" · ")}
                    </div>

                    <div className="mt-3 text-sm text-purple-300 font-semibold">
                      Outcomes & Innovations
                    </div>
                    <p className="text-gray-300 text-sm">{p.outcomes}</p>

                    <div className="mt-3 text-sm text-purple-300 font-semibold">
                      Challenges & Solutions
                    </div>
                    <p className="text-gray-300 text-sm">{p.challenges}</p>

                    <div className="mt-3">
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noreferrer"
                          className="underline text-purple-300 mr-4"
                        >
                          Live Demo
                        </a>
                      )}
                      {p.repo && (
                        <a
                          href={p.repo}
                          target="_blank"
                          rel="noreferrer"
                          className="underline text-purple-300"
                        >
                          Repository
                        </a>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="text-sm text-purple-300 font-semibold">
                      Visuals / Artifacts
                    </div>
                    <div className="mt-2 bg-gray-900/30 rounded-md p-3 text-gray-300 text-sm">
                      {p.visuals}
                    </div>

                    <div className="mt-4 text-sm text-purple-300 font-semibold">
                      Publications / Deliverables
                    </div>
                    <div className="text-gray-300 text-sm mt-2">
                      {p.publications}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADVANCED SKILL DEVELOPMENT & MASTERY */}
      <section
        id="advanced-skills"
        className="py-20 bg-gradient-to-b from-black via-purple-950/5 to-black"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-6">
            Advanced Skill Development & Mastery
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-purple-950/20 to-black border border-purple-900/30 rounded-2xl p-6">
              <h3 className="font-semibold text-white">Cloud & DevOps</h3>
              <p className="text-gray-300 text-sm mt-2">
                Docker, CI/CD, GitHub Actions, basic AWS deployments.
              </p>
              <div className="mt-3 text-sm text-purple-300 font-semibold">
                Artifact
              </div>
              <pre className="bg-black/60 p-3 rounded text-xs text-gray-300 overflow-auto">{`# sample Dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["node","index.js"]`}</pre>
            </div>

            <div className="bg-gradient-to-br from-purple-950/20 to-black border border-purple-900/30 rounded-2xl p-6">
              <h3 className="font-semibold text-white">Data Analysis & ML</h3>
              <p className="text-gray-300 text-sm mt-2">
                Time-series analysis, basic ML pipelines, data cleaning with
                Pandas.
              </p>
              <div className="mt-3 text-sm text-purple-300 font-semibold">
                Artifact
              </div>
              <pre className="bg-black/60 p-3 rounded text-xs text-gray-300 overflow-auto">{`# sample pandas snippet
import pandas as pd
df = pd.read_csv('sensor.csv')
df['ts'] = pd.to_datetime(df.ts)
df = df.set_index('ts').resample('1H').mean()`}</pre>
            </div>

            <div className="bg-gradient-to-br from-purple-950/20 to-black border border-purple-900/30 rounded-2xl p-6">
              <h3 className="font-semibold text-white">
                Design Thinking & Communication
              </h3>
              <p className="text-gray-300 text-sm mt-2">
                User-centred design, prototyping, technical writing and
                presentations.
              </p>
              <div className="mt-3 text-sm text-purple-300 font-semibold">
                Artifact
              </div>
              <div className="text-gray-300 text-sm">
                Slides, README documentation and design files (PDF)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COLLABORATIVE & LEADERSHIP EXPERIENCES */}
      <section id="leadership" className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-6">
            Collaborative & Leadership Experiences
          </h2>
          <div className="bg-gradient-to-br from-purple-950/20 to-black border border-purple-900/30 rounded-2xl p-6">
            <h3 className="font-semibold text-white">
              Student Project Lead — NeerSetu
            </h3>
            <p className="text-gray-300">
              Role: Project lead coordinating a 5-member team across data,
              backend and UX. Managed timelines, delegated tasks, and led weekly
              sprints.
            </p>
            <div className="mt-3 text-gray-300">
              <strong>Conflict resolution:</strong> When data collection lagged,
              I reorganized the pipeline priorities and paired members to reduce
              single points of failure.
            </div>

            <h3 className="font-semibold text-white mt-6">
              TA, Treasurer & Mentoring
            </h3>
            <p className="text-gray-300">
              Teaching Assistant for Data Structures — assisted labs, graded
              assignments and mentored students on Git and testing. Treasurer of
              the Cubing Club — managed budgets and event coordination.
            </p>
          </div>
        </div>
      </section>

      {/* GLOBAL AWARENESS & ETHICAL CONSIDERATIONS */}
      <section
        id="ethics"
        className="py-20 bg-gradient-to-b from-black via-purple-950/5 to-black"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-6">
            Global Awareness & Ethical Considerations
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-purple-950/20 to-black border border-purple-900/30 rounded-2xl p-6">
              <h3 className="font-semibold text-white">
                Case Study: NeerSetu — Data Privacy
              </h3>
              <p className="text-gray-300 mt-2">
                The chatbot avoids storing PII and uses aggregated outputs for
                recommendations. Role-based access and audit logging were added
                to protect sensitive data.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-950/20 to-black border border-purple-900/30 rounded-2xl p-6">
              <h3 className="font-semibold text-white">Global Perspective</h3>
              <p className="text-gray-300 mt-2">
                UrbanHeat work highlighted how socio-economic factors shape
                exposure to climate risks; anonymized datasets and transparent
                reporting were shared with stakeholders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FUTURE ASPIRATIONS & PROFESSIONAL DEVELOPMENT */}
      <section id="future" className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-6">
            Future Aspirations & Professional Development
          </h2>
          <div className="bg-gradient-to-br from-purple-950/20 to-black border border-purple-900/30 rounded-2xl p-6 text-gray-300">
            <p>
              I aim to pursue research and industry work at the intersection of
              climate data systems and scalable backend platforms. Next steps:
            </p>
            <ul className="list-disc list-inside mt-3">
              <li>
                Deepen knowledge in distributed systems and observability.
              </li>
              <li>Pursue internships in cloud and data engineering teams.</li>
              <li>Publish at least one conference poster by 2026.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CONCLUSION & SELF-ASSESSMENT (SWOT) */}
      <section
        id="conclusion"
        className="py-20 bg-gradient-to-b from-black via-purple-950/5 to-black"
      >
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-6">
            Conclusion & Self-Assessment
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-purple-950/20 to-black border border-purple-900/30 rounded-2xl p-6 text-gray-300">
              <h3 className="font-semibold text-white">Reflection</h3>
              <p className="mt-2">
                This portfolio captures projects that improved my ability to
                synthesize across domains. I learned to communicate technical
                work and consider ethical impacts early.
              </p>

              <h3 className="font-semibold text-white mt-4">
                Self-evaluation vs Goals
              </h3>
              <p className="mt-2">
                Strengths: backend & data skills, DSA practice; Areas to
                improve: large-scale distributed systems and formal ML
                validation.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-950/20 to-black border border-purple-900/30 rounded-2xl p-6 text-gray-300">
              <h3 className="font-semibold text-white">SWOT Analysis</h3>
              <ul className="list-disc list-inside mt-2">
                <li>
                  <strong>Strengths:</strong> Full-stack experience,
                  cross-domain projects, strong Git & CI habits.
                </li>
                <li>
                  <strong>Weaknesses:</strong> Limited large-scale cloud
                  production experience.
                </li>
                <li>
                  <strong>Opportunities:</strong> Internships, open-source
                  contributions, conference submissions.
                </li>
                <li>
                  <strong>Threats:</strong> Rapidly changing tech — need
                  continuous learning.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-4">Testimonials</h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-purple-950/20 to-black border border-purple-900/30 rounded-2xl p-4 text-gray-300">
              <div className="font-semibold text-white">
                Dr. A. Sharma — Research Supervisor
              </div>
              <div className="mt-2 text-sm">
                "Pratham demonstrated strong research instincts, turned messy
                sensor data into publishable insights, and communicated results
                clearly to stakeholders."
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-950/20 to-black border border-purple-900/30 rounded-2xl p-4 text-gray-300">
              <div className="font-semibold text-white">
                Ms. R. Verma — Internship Manager
              </div>
              <div className="mt-2 text-sm">
                "Reliable, quick to learn, and delivered critical CI
                improvements during the internship."
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS (short list) */}
      <section
        id="projects"
        className="py-20 bg-gradient-to-b from-black via-purple-950/5 to-black"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-6">
            Featured Projects
          </h2>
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
                <p className="text-gray-400 text-sm mb-4">{p.overview}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {p.methodologies.map((t) => (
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

      {/* CONTACT / SUBMISSION */}
      <section id="contact" className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Contact & Submission
          </h2>
          <p className="text-gray-300 mb-4">
            Preferred hosting platform: <strong>Vercel</strong>. After
            deploying, paste the public URL in your assignment submission.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${EMAIL}`}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-purple-700 text-white"
            >
              <Mail size={18} className="inline-block mr-2" /> Email: {EMAIL}
            </a>
            <a
              href={`tel:${PHONE.replace(/\s+/g, "")}`}
              className="px-6 py-3 rounded-lg border border-purple-700 text-purple-300"
            >
              Call: {PHONE}
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg border border-purple-700 text-purple-300"
            >
              <Github size={18} className="inline-block mr-2" /> GitHub
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg border border-purple-700 text-purple-300"
            >
              <Linkedin size={18} className="inline-block mr-2" /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 bg-black border-t border-purple-900/30 text-center">
        <div className="text-gray-400 text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="text-purple-400 font-semibold">Pratham Mehta</span>.
          Academic Portfolio.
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
