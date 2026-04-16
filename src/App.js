import { useState, useEffect, useRef } from "react";

const ME = {
  name: "Your Name",
  title: "Computer Science Student",
  university: "Your University · B.Tech CSE · 2025",
  email: "youremail@gmail.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  leetcode: "https://leetcode.com/yourusername",
  bio: "I architect systems and craft experiences. Obsessed with the intersection of elegant algorithms and beautiful interfaces. Currently exploring distributed systems, AI/ML, and everything in between.",
};

const SKILLS = [
  { name: "Python", level: 92, cat: "lang" },
  { name: "C++", level: 85, cat: "lang" },
  { name: "JavaScript", level: 88, cat: "lang" },
  { name: "TypeScript", level: 80, cat: "lang" },
  { name: "Java", level: 75, cat: "lang" },
  { name: "React", level: 90, cat: "frontend" },
  { name: "Next.js", level: 82, cat: "frontend" },
  { name: "Three.js", level: 65, cat: "frontend" },
  { name: "Node.js", level: 84, cat: "backend" },
  { name: "FastAPI", level: 78, cat: "backend" },
  { name: "PostgreSQL", level: 80, cat: "backend" },
  { name: "MongoDB", level: 76, cat: "backend" },
  { name: "Docker", level: 74, cat: "devops" },
  { name: "AWS", level: 68, cat: "devops" },
  { name: "Git", level: 95, cat: "devops" },
  { name: "Linux", level: 85, cat: "devops" },
];

const PROJECTS = [
  {
    id: 1, title: "NeuralNav", subtitle: "AI-Powered Study Assistant",
    desc: "RAG-based LLM assistant that ingests lecture PDFs, generates smart flashcards, quizzes, and concept maps. Achieved 40% better retention in user testing.",
    tech: ["Python", "LangChain", "Pinecone", "React", "FastAPI"],
    github: "#", demo: "#", color: "#a78bfa", stat: "40% retention boost",
  },
  {
    id: 2, title: "ChordDB", subtitle: "Distributed Key-Value Store",
    desc: "Consistent-hashing DHT with Chord protocol. Supports replication, leader election, and fault tolerance. Benchmarked at 50k ops/sec on a 6-node cluster.",
    tech: ["Go", "gRPC", "Raft", "Docker", "Prometheus"],
    github: "#", demo: "#", color: "#38bdf8", stat: "50k ops/sec",
  },
  {
    id: 3, title: "PixelFlow", subtitle: "Real-time Collaborative Canvas",
    desc: "Figma-like collaborative whiteboard with operational transformation for conflict resolution. Supports 100+ concurrent users with sub-50ms latency.",
    tech: ["Next.js", "WebSockets", "Redis", "CRDT", "Canvas API"],
    github: "#", demo: "#", color: "#34d399", stat: "100+ concurrent users",
  },
  {
    id: 4, title: "MiniLang", subtitle: "Custom Language Compiler",
    desc: "Full compiler pipeline: lexer → parser → semantic analysis → IR generation → x86 codegen. Implements closures, first-class functions, and type inference.",
    tech: ["C++", "LLVM", "CMake", "Flex", "Bison"],
    github: "#", demo: null, color: "#fb923c", stat: "Full pipeline",
  },
  {
    id: 5, title: "EcoTrack", subtitle: "Carbon Footprint Analyzer",
    desc: "ML model predicting personal carbon footprint from lifestyle data. Mobile app with gamified reduction challenges. Won 2nd place at HackIndia 2024.",
    tech: ["Python", "scikit-learn", "React Native", "Firebase"],
    github: "#", demo: "#", color: "#f472b6", stat: "HackIndia 2nd place",
  },
  {
    id: 6, title: "SwiftQ", subtitle: "Message Queue System",
    desc: "Kafka-inspired persistent message queue with topic partitioning, consumer groups, and at-least-once delivery. Written from scratch in Rust.",
    tech: ["Rust", "Tokio", "RocksDB", "Protocol Buffers"],
    github: "#", demo: null, color: "#fbbf24", stat: "Built in Rust",
  },
];

const TIMELINE = [
  { year: "2024", title: "SWE Intern @ TechCorp", desc: "Built microservices handling 2M+ daily requests. Reduced API latency by 35%.", type: "work" },
  { year: "2024", title: "Winner — Smart India Hackathon", desc: "Led 6-member team to build an AI-powered grievance redressal platform.", type: "award" },
  { year: "2023", title: "Open Source Contributor", desc: "Merged 25+ PRs to major React and Python libraries. 200+ GitHub stars.", type: "os" },
  { year: "2023", title: "Research Assistant — NLP Lab", desc: "Worked on transformer fine-tuning for low-resource Indian languages.", type: "research" },
  { year: "2022", title: "Started B.Tech CSE", desc: "Joined Your University. Placed in top 0.5% of entrance exam.", type: "edu" },
];

function ParticleField() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;
    const mouse = { x: -9999, y: -9999 };
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    canvas.parentElement.addEventListener("mousemove", e => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * 1400, y: Math.random() * 900,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.8 + 0.4, opacity: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.5 ? "#a78bfa" : "#38bdf8",
    }));
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 90) { p.x += dx / d * 0.7; p.y += dy / d * 0.7; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color; ctx.globalAlpha = p.opacity; ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 90) {
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = "#a78bfa"; ctx.globalAlpha = (1 - d / 90) * 0.12; ctx.lineWidth = 0.5; ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
}

function TypeWriter({ texts }) {
  const [display, setDisplay] = useState("");
  const [idx, setIdx] = useState(0);
  const [char, setChar] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const cur = texts[idx];
    const t = setTimeout(() => {
      if (!del) {
        if (char < cur.length) { setDisplay(cur.slice(0, char + 1)); setChar(c => c + 1); }
        else setTimeout(() => setDel(true), 2000);
      } else {
        if (char > 0) { setDisplay(cur.slice(0, char - 1)); setChar(c => c - 1); }
        else { setDel(false); setIdx(i => (i + 1) % texts.length); }
      }
    }, del ? 35 : 75);
    return () => clearTimeout(t);
  }, [char, del, idx, texts]);
  return <span style={{ color: "#a78bfa" }}>{display}<span style={{ animation: "blink 1s step-end infinite" }}>▌</span></span>;
}

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transition: `opacity 0.75s ease ${delay}ms, transform 0.75s ease ${delay}ms`, opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(28px)" }}>
      {children}
    </div>
  );
}

function SkillBar({ name, level, color }) {
  const [w, setW] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setTimeout(() => setW(level), 150); obs.disconnect(); } }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [level]);
  return (
    <div ref={ref} style={{ marginBottom: "12px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "#c4b5fd" }}>{name}</span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: color }}>{level}%</span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: "100px", height: "4px", overflow: "hidden" }}>
        <div style={{ width: `${w}%`, height: "100%", background: `linear-gradient(90deg, ${color}, #38bdf8)`, borderRadius: "100px", transition: "width 1.4s cubic-bezier(0.16,1,0.3,1)" }} />
      </div>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle");
  const inp = { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(167,139,250,0.2)", borderRadius: "10px", color: "#e2e8f0", padding: "12px 16px", fontSize: "14px", fontFamily: "'Inter', sans-serif", width: "100%", outline: "none", transition: "border-color 0.2s", boxSizing: "border-box" };
  const handle = () => {
    if (!form.name || !form.email || !form.message) { setStatus("error"); return; }
    const body = encodeURIComponent(`Hi ${ME.name},\n\n${form.message}\n\n---\nFrom: ${form.name}\nEmail: ${form.email}`);
    const subj = encodeURIComponent(form.subject || `Portfolio Contact from ${form.name}`);
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${ME.email}&su=${subj}&body=${body}`, "_blank");
    setStatus("sent");
    setTimeout(() => { setForm({ name: "", email: "", subject: "", message: "" }); setStatus("idle"); }, 3000);
  };
  return (
    <div style={{ display: "grid", gap: "14px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
        <div>
          <label style={{ display: "block", fontSize: "11px", color: "#a78bfa", marginBottom: "6px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em" }}>NAME *</label>
          <input style={inp} placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} onFocus={e => e.target.style.borderColor = "#a78bfa"} onBlur={e => e.target.style.borderColor = "rgba(167,139,250,0.2)"} />
        </div>
        <div>
          <label style={{ display: "block", fontSize: "11px", color: "#a78bfa", marginBottom: "6px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em" }}>EMAIL *</label>
          <input style={inp} type="email" placeholder="you@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} onFocus={e => e.target.style.borderColor = "#a78bfa"} onBlur={e => e.target.style.borderColor = "rgba(167,139,250,0.2)"} />
        </div>
      </div>
      <div>
        <label style={{ display: "block", fontSize: "11px", color: "#a78bfa", marginBottom: "6px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em" }}>SUBJECT</label>
        <input style={inp} placeholder="What's this about?" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} onFocus={e => e.target.style.borderColor = "#a78bfa"} onBlur={e => e.target.style.borderColor = "rgba(167,139,250,0.2)"} />
      </div>
      <div>
        <label style={{ display: "block", fontSize: "11px", color: "#a78bfa", marginBottom: "6px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em" }}>MESSAGE *</label>
        <textarea style={{ ...inp, minHeight: "120px", resize: "vertical" }} placeholder="Tell me about your project or opportunity..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} onFocus={e => e.target.style.borderColor = "#a78bfa"} onBlur={e => e.target.style.borderColor = "rgba(167,139,250,0.2)"} />
      </div>
      {status === "error" && <p style={{ color: "#f87171", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace" }}>Please fill in all required fields.</p>}
      <button onClick={handle} style={{ padding: "14px", background: status === "sent" ? "rgba(52,211,153,0.15)" : "linear-gradient(135deg, #7c3aed, #2563eb)", border: status === "sent" ? "1px solid #34d399" : "none", borderRadius: "10px", color: status === "sent" ? "#34d399" : "#fff", fontSize: "15px", fontWeight: 600, fontFamily: "'Inter', sans-serif", cursor: "pointer", letterSpacing: "0.01em" }}>
        {status === "sent" ? "✓ Opening Gmail..." : "Send via Gmail →"}
      </button>
      <p style={{ fontSize: "12px", color: "#4b5563", textAlign: "center", fontFamily: "'JetBrains Mono', monospace" }}>Opens Gmail compose · No data stored</p>
    </div>
  );
}

function SectionLabel({ num, title, centered }) {
  return (
    <div style={{ textAlign: centered ? "center" : "left" }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#4b5563", letterSpacing: "0.15em", marginBottom: "10px" }}>{num}. {title.toLowerCase().replace(/ /g, "_")}.tsx</div>
      <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
        {title}<span style={{ background: "linear-gradient(135deg,#a78bfa,#38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>.</span>
      </h2>
      <div style={{ width: "44px", height: "3px", background: "linear-gradient(90deg,#7c3aed,#2563eb)", borderRadius: "100px", marginTop: "14px", marginLeft: centered ? "auto" : 0, marginRight: centered ? "auto" : 0 }} />
    </div>
  );
}

const skillColors = { lang: "#a78bfa", frontend: "#38bdf8", backend: "#34d399", devops: "#fb923c" };
const typeColors = { work: "#38bdf8", award: "#fbbf24", os: "#34d399", research: "#a78bfa", edu: "#fb923c" };
const C = { bg: "#030712", glass: "rgba(255,255,255,0.04)", border: "rgba(255,255,255,0.07)", purple: "#a78bfa", text: "#f1f5f9", muted: "#64748b", subtle: "#94a3b8" };

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [skillFilter, setSkillFilter] = useState("all");
  const refs = useRef({});

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500;700&display=swap');
      *{margin:0;padding:0;box-sizing:border-box} html{scroll-behavior:smooth} body{background:#030712;overflow-x:hidden}
      @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
      @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}
      @keyframes orb1{0%,100%{transform:translate(0,0)}50%{transform:translate(50px,-35px)}}
      @keyframes orb2{0%,100%{transform:translate(0,0)}50%{transform:translate(-45px,40px)}}
      ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#030712}::-webkit-scrollbar-thumb{background:linear-gradient(#7c3aed,#2563eb);border-radius:2px}
      .gc{transition:all 0.3s;}.gc:hover{transform:translateY(-6px) !important;border-color:rgba(167,139,250,0.35)!important}
      .nl{transition:all 0.2s;cursor:pointer;}.nl:hover{color:#a78bfa!important}
      .plink{transition:all 0.2s;}.plink:hover{background:rgba(255,255,255,0.08)!important;color:#fff!important}
      .sbtn{transition:all 0.2s;}.sbtn:hover{background:rgba(167,139,250,0.12)!important;border-color:#a78bfa!important;transform:translateY(-2px)}
      .sf{transition:all 0.2s;cursor:pointer;}.sf:hover{border-color:#a78bfa!important}
    `;
    document.head.appendChild(style);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => { document.head.removeChild(style); window.removeEventListener("scroll", onScroll); };
  }, []);

  const nav = id => { refs.current[id]?.scrollIntoView({ behavior: "smooth" }); setActiveSection(id); };
  const navItems = [{ id: "home", label: "Home" }, { id: "about", label: "About" }, { id: "skills", label: "Skills" }, { id: "projects", label: "Projects" }, { id: "timeline", label: "Journey" }, { id: "contact", label: "Contact" }];
  const filteredSkills = skillFilter === "all" ? SKILLS : SKILLS.filter(s => s.cat === skillFilter);

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'Inter', sans-serif", overflowX: "hidden" }}>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 999, background: scrolled ? "rgba(3,7,18,0.88)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? `1px solid ${C.border}` : "none", transition: "all 0.4s", padding: "0 clamp(1rem,5vw,4rem)", display: "flex", alignItems: "center", justifyContent: "space-between", height: "66px" }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: "17px" }}>
          <span style={{ color: C.purple }}>&lt;</span><span style={{ color: C.text }}>YN</span><span style={{ color: C.purple }}> /&gt;</span>
        </div>
        <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
          {navItems.map(item => (
            <button key={item.id} className="nl" onClick={() => nav(item.id)} style={{ background: activeSection === item.id ? "rgba(167,139,250,0.1)" : "transparent", border: "none", cursor: "pointer", padding: "6px 14px", borderRadius: "100px", fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: 500, color: activeSection === item.id ? C.purple : C.muted }}>
              {item.label}
            </button>
          ))}
          <a href={`mailto:${ME.email}`} style={{ marginLeft: "10px", padding: "7px 18px", background: "linear-gradient(135deg,#7c3aed,#2563eb)", borderRadius: "100px", color: "#fff", fontSize: "13px", fontWeight: 600, textDecoration: "none", boxShadow: "0 0 18px rgba(124,58,237,0.35)" }}>Hire Me</a>
        </div>
      </nav>

      {/* HERO */}
      <section ref={el => refs.current.home = el} style={{ minHeight: "100vh", position: "relative", display: "flex", alignItems: "center", overflow: "hidden", paddingTop: "66px" }}>
        <ParticleField />
        <div style={{ position: "absolute", width: "700px", height: "700px", borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.13) 0%, transparent 70%)", top: "-150px", right: "-150px", animation: "orb1 14s ease-in-out infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)", bottom: "-80px", left: "-80px", animation: "orb2 18s ease-in-out infinite", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 clamp(1rem,5vw,4rem)", position: "relative", zIndex: 1, width: "100%" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "60px", alignItems: "center" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(167,139,250,0.09)", border: "1px solid rgba(167,139,250,0.22)", borderRadius: "100px", padding: "6px 16px", marginBottom: "28px" }}>
                <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#34d399", animation: "blink 2s step-end infinite" }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#a78bfa", letterSpacing: "0.08em" }}>OPEN TO OPPORTUNITIES</span>
              </div>

              <h1 style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: "20px" }}>
                Hi, I'm{" "}
                <span style={{ background: "linear-gradient(135deg,#a78bfa,#38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{ME.name}</span>
              </h1>

              <div style={{ fontSize: "clamp(1rem, 2.5vw, 1.4rem)", color: C.subtle, fontFamily: "'JetBrains Mono', monospace", marginBottom: "28px", minHeight: "34px" }}>
                <TypeWriter texts={["Full Stack Developer", "Systems Programmer", "Open Source Contributor", "CS Student"]} />
              </div>

              <p style={{ maxWidth: "540px", color: C.muted, lineHeight: 1.85, fontSize: "16px", marginBottom: "40px" }}>{ME.bio}</p>

              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
                <button onClick={() => nav("projects")} style={{ padding: "13px 28px", background: "linear-gradient(135deg,#7c3aed,#2563eb)", border: "none", borderRadius: "12px", color: "#fff", fontSize: "15px", fontWeight: 600, cursor: "pointer", boxShadow: "0 0 28px rgba(124,58,237,0.4)" }}>View Projects</button>
                <button onClick={() => nav("contact")} style={{ padding: "13px 28px", background: "transparent", border: "1px solid rgba(167,139,250,0.25)", borderRadius: "12px", color: C.subtle, fontSize: "15px", fontWeight: 500, cursor: "pointer" }}>Contact Me</button>
                <a href={ME.github} style={{ padding: "13px 20px", background: "rgba(255,255,255,0.04)", border: `1px solid ${C.border}`, borderRadius: "12px", color: C.subtle, fontSize: "13px", textDecoration: "none", fontFamily: "'JetBrains Mono', monospace" }}>GitHub ↗</a>
              </div>

              <div style={{ display: "flex", gap: "32px", marginTop: "48px" }}>
                {[["15+", "Projects"], ["500+", "LeetCode"], ["30+", "OSS PRs"], ["9.1", "CGPA"]].map(([n, l]) => (
                  <div key={l}>
                    <div style={{ fontSize: "1.8rem", fontWeight: 800, background: "linear-gradient(135deg,#a78bfa,#38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{n}</div>
                    <div style={{ fontSize: "11px", color: C.muted, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.06em", marginTop: "2px" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ position: "relative", flexShrink: 0 }}>
              <div style={{ width: "230px", height: "230px", borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%", background: "linear-gradient(135deg,rgba(124,58,237,0.25),rgba(37,99,235,0.25))", border: "1px solid rgba(167,139,250,0.25)", display: "flex", alignItems: "center", justifyContent: "center", animation: "float 6s ease-in-out infinite", backdropFilter: "blur(8px)" }}>
                <span style={{ fontSize: "75px" }}>👨‍💻</span>
              </div>
              <div style={{ position: "absolute", top: "-18px", right: "-18px", width: "72px", height: "72px", borderRadius: "50%", background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.25)", display: "flex", alignItems: "center", justifyContent: "center", animation: "float 4s ease-in-out infinite 1s" }}>
                <span style={{ fontSize: "26px" }}>⚡</span>
              </div>
              <div style={{ position: "absolute", bottom: "-10px", left: "-18px", width: "58px", height: "58px", borderRadius: "50%", background: "rgba(251,146,60,0.08)", border: "1px solid rgba(251,146,60,0.25)", display: "flex", alignItems: "center", justifyContent: "center", animation: "float 5s ease-in-out infinite 2s" }}>
                <span style={{ fontSize: "22px" }}>🏆</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section ref={el => refs.current.about = el} style={{ padding: "110px clamp(1rem,5vw,4rem)", maxWidth: "1100px", margin: "0 auto" }}>
        <Reveal>
          <SectionLabel num="01" title="About Me" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "56px", marginTop: "52px", alignItems: "start" }}>
            <div>
              <p style={{ color: C.subtle, lineHeight: 1.9, fontSize: "15px", marginBottom: "18px" }}>I'm a CS student who genuinely loves the craft. I treat every project as an opportunity to push my understanding — whether that means reading OSTEP at midnight or dissecting a compiler paper.</p>
              <p style={{ color: C.subtle, lineHeight: 1.9, fontSize: "15px", marginBottom: "30px" }}>My sweet spot is full-stack development and systems programming. I love the contrast of building something fast and correct at the systems level, then making it beautiful at the UI level.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "9px" }}>
                {["DSA", "System Design", "Machine Learning", "Open Source", "Competitive Prog.", "UI/UX"].map(t => (
                  <span key={t} style={{ padding: "5px 13px", background: "rgba(167,139,250,0.07)", border: "1px solid rgba(167,139,250,0.18)", borderRadius: "100px", fontSize: "12px", color: "#c4b5fd", fontFamily: "'JetBrains Mono', monospace" }}>{t}</span>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gap: "12px" }}>
              {[
                { icon: "🎓", label: "Education", val: ME.university },
                { icon: "📍", label: "Location", val: "India · Open to Remote" },
                { icon: "💼", label: "Looking For", val: "SWE Internship / Full-time" },
                { icon: "🛠", label: "Currently Building", val: "Distributed message queue in Rust" },
              ].map(({ icon, label, val }) => (
                <div key={label} className="gc" style={{ background: C.glass, border: `1px solid ${C.border}`, borderRadius: "14px", padding: "14px 18px", display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={{ fontSize: "20px", flexShrink: 0 }}>{icon}</span>
                  <div>
                    <div style={{ fontSize: "10px", color: C.purple, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", marginBottom: "3px" }}>{label.toUpperCase()}</div>
                    <div style={{ fontSize: "13px", color: C.text }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* SKILLS */}
      <section ref={el => refs.current.skills = el} style={{ padding: "110px clamp(1rem,5vw,4rem)", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <Reveal>
            <SectionLabel num="02" title="Skills & Arsenal" />
            <div style={{ display: "flex", gap: "8px", marginTop: "28px", flexWrap: "wrap" }}>
              {["all", "lang", "frontend", "backend", "devops"].map(f => (
                <button key={f} className="sf" onClick={() => setSkillFilter(f)} style={{ padding: "6px 16px", background: skillFilter === f ? "rgba(167,139,250,0.12)" : "transparent", border: skillFilter === f ? "1px solid rgba(167,139,250,0.45)" : `1px solid ${C.border}`, borderRadius: "100px", color: skillFilter === f ? C.purple : C.muted, fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", cursor: "pointer" }}>
                  {f === "all" ? "All" : f === "lang" ? "Languages" : f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "12px", marginTop: "28px" }}>
            {filteredSkills.map((s, i) => (
              <Reveal key={s.name} delay={i * 35}>
                <div style={{ background: C.glass, border: `1px solid ${C.border}`, borderRadius: "12px", padding: "16px 18px" }}>
                  <SkillBar name={s.name} level={s.level} color={skillColors[s.cat]} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section ref={el => refs.current.projects = el} style={{ padding: "110px clamp(1rem,5vw,4rem)", maxWidth: "1100px", margin: "0 auto" }}>
        <Reveal><SectionLabel num="03" title="Featured Projects" /></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "18px", marginTop: "44px" }}>
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 55}>
              <div className="gc" style={{ background: C.glass, border: `1px solid ${C.border}`, borderRadius: "16px", padding: "22px", display: "flex", flexDirection: "column", height: "100%" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "14px" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: `${p.color}18`, border: `1px solid ${p.color}28`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>🔬</div>
                  <span style={{ padding: "3px 10px", background: `${p.color}13`, border: `1px solid ${p.color}28`, borderRadius: "100px", fontSize: "10px", color: p.color, fontFamily: "'JetBrains Mono', monospace" }}>{p.stat}</span>
                </div>
                <h3 style={{ fontSize: "17px", fontWeight: 700, color: C.text, marginBottom: "3px" }}>{p.title}</h3>
                <p style={{ fontSize: "11px", color: p.color, fontFamily: "'JetBrains Mono', monospace", marginBottom: "12px" }}>{p.subtitle}</p>
                <p style={{ fontSize: "13px", color: C.muted, lineHeight: 1.7, flex: 1, marginBottom: "16px" }}>{p.desc}</p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "16px" }}>
                  {p.tech.map(t => (
                    <span key={t} style={{ padding: "2px 9px", background: "rgba(255,255,255,0.03)", border: `1px solid ${C.border}`, borderRadius: "5px", fontSize: "10px", color: C.subtle, fontFamily: "'JetBrains Mono', monospace" }}>{t}</span>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <a href={p.github} className="plink" style={{ flex: 1, padding: "8px", background: "rgba(255,255,255,0.03)", border: `1px solid ${C.border}`, borderRadius: "8px", color: C.muted, fontSize: "12px", textDecoration: "none", textAlign: "center", fontFamily: "'JetBrains Mono', monospace" }}>GitHub</a>
                  {p.demo && <a href={p.demo} className="plink" style={{ flex: 1, padding: "8px", background: `${p.color}12`, border: `1px solid ${p.color}28`, borderRadius: "8px", color: p.color, fontSize: "12px", textDecoration: "none", textAlign: "center", fontFamily: "'JetBrains Mono', monospace" }}>Demo ↗</a>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section ref={el => refs.current.timeline = el} style={{ padding: "110px clamp(1rem,5vw,4rem)", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <Reveal><SectionLabel num="04" title="My Journey" centered /></Reveal>
          <div style={{ marginTop: "52px", position: "relative" }}>
            <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: "1px", background: "linear-gradient(to bottom, transparent, rgba(167,139,250,0.25), transparent)", transform: "translateX(-50%)" }} />
            {TIMELINE.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <Reveal key={i} delay={i * 80}>
                  <div style={{ display: "flex", justifyContent: left ? "flex-start" : "flex-end", marginBottom: "36px", position: "relative" }}>
                    <div className="gc" style={{ width: "44%", background: C.glass, border: `1px solid ${C.border}`, borderRadius: "12px", padding: "16px 18px" }}>
                      <div style={{ fontSize: "10px", color: typeColors[item.type], fontFamily: "'JetBrains Mono', monospace", marginBottom: "5px", letterSpacing: "0.05em" }}>{item.year}</div>
                      <h4 style={{ fontSize: "13px", fontWeight: 600, color: C.text, marginBottom: "5px" }}>{item.title}</h4>
                      <p style={{ fontSize: "12px", color: C.muted, lineHeight: 1.6 }}>{item.desc}</p>
                    </div>
                    <div style={{ position: "absolute", left: "50%", top: "18px", transform: "translate(-50%, -50%)", width: "11px", height: "11px", borderRadius: "50%", background: typeColors[item.type], border: `2px solid #030712` }} />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section ref={el => refs.current.contact = el} style={{ padding: "110px clamp(1rem,5vw,4rem)", maxWidth: "1100px", margin: "0 auto" }}>
        <Reveal><SectionLabel num="05" title="Get In Touch" centered /></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", marginTop: "52px", alignItems: "start" }}>
          <Reveal delay={80}>
            <div>
              <h3 style={{ fontSize: "1.8rem", fontWeight: 700, color: C.text, marginBottom: "14px", lineHeight: 1.3 }}>
                Let's build something <span style={{ background: "linear-gradient(135deg,#a78bfa,#38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>amazing</span>
              </h3>
              <p style={{ color: C.muted, lineHeight: 1.85, marginBottom: "32px", fontSize: "14px" }}>Whether you have an internship opportunity, want to collaborate, or just want to talk tech — I respond within 24 hours.</p>
              <div style={{ display: "grid", gap: "10px" }}>
                {[
                  { label: "Email", val: ME.email, href: `mailto:${ME.email}`, icon: "✉" },
                  { label: "GitHub", val: "@yourusername", href: ME.github, icon: "⌘" },
                  { label: "LinkedIn", val: "in/yourusername", href: ME.linkedin, icon: "◈" },
                  { label: "LeetCode", val: "@yourusername", href: ME.leetcode, icon: "◎" },
                ].map(({ label, val, href, icon }) => (
                  <a key={label} href={href} className="sbtn" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: C.glass, border: `1px solid ${C.border}`, borderRadius: "12px", textDecoration: "none", color: "inherit" }}>
                    <span style={{ fontSize: "16px", color: C.purple, width: "22px", textAlign: "center" }}>{icon}</span>
                    <div>
                      <div style={{ fontSize: "10px", color: C.purple, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em" }}>{label.toUpperCase()}</div>
                      <div style={{ fontSize: "13px", color: C.subtle }}>{val}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div style={{ background: "rgba(167,139,250,0.04)", border: "1px solid rgba(167,139,250,0.15)", borderRadius: "18px", padding: "28px", backdropFilter: "blur(12px)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "22px" }}>
                <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(234,67,53,0.12)", border: "1px solid rgba(234,67,53,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "15px" }}>✉</div>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: C.text }}>Send via Gmail</div>
                  <div style={{ fontSize: "11px", color: C.muted }}>Opens Gmail compose directly</div>
                </div>
              </div>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "28px clamp(1rem,5vw,4rem)", borderTop: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: C.muted }}>
          © 2025 <span style={{ color: C.purple }}>YourName</span> · Built with React · Deployed on Vercel
        </span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#374151" }}>Designed with ♥ and too much coffee</span>
      </footer>
    </div>
  );
}
