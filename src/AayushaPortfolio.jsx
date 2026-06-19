import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Experience", "Projects", "Contact"];

const SKILLS = [
  { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"] },
  { category: "Design", items: ["Graphic Design", "Visual Communication", "Layout Design"] },
  { category: "Networking", items: ["CCNA Certified", "Enterprise Networking", "Network Security"] },
  { category: "Programming", items: ["Python", "Machine Learning", "Survival Analysis"] },
];

const CERTS = [
  "Python Essentials 1",
  "CCNA: Enterprise Networking, Security, and Automation",
  "CCNA: Switching, Routing, and Wireless Essentials",
  "CCNA: Introduction to Networks",
];

function TypewriterText({ texts }) {
  const [displayed, setDisplayed] = useState("");
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIdx];
    let timeout;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), 80);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), 40);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setTextIdx((i) => (i + 1) % texts.length);
    }
    setDisplayed(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, textIdx, texts]);

  return (
    <span style={{ color: "#f472b6" }}>
      {displayed}
      <span style={{ animation: "blink 1s step-end infinite", color: "#f472b6" }}>|</span>
    </span>
  );
}

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  useEffect(() => {
    const handler = () => {
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.toLowerCase());
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom > 120) { setActiveSection(link); break; }
      }
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const styles = {
    root: {
      fontFamily: "'Inter', sans-serif",
      background: "#0f1117",
      color: "#e2e8f0",
      minHeight: "100vh",
      scrollBehavior: "smooth",
    },
    nav: {
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(15,17,23,0.92)", backdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(244,114,182,0.15)",
      padding: "0 2rem", display: "flex", alignItems: "center",
      justifyContent: "space-between", height: "60px",
    },
    navBrand: {
      fontFamily: "'Courier New', monospace",
      fontWeight: 700, fontSize: "1.1rem",
      color: "#f472b6", letterSpacing: "-0.02em",
    },
    navLinks: {
      display: "flex", gap: "2rem", listStyle: "none", margin: 0, padding: 0,
    },
    navLink: (active) => ({
      cursor: "pointer", fontSize: "0.875rem",
      color: active ? "#f472b6" : "#94a3b8",
      fontWeight: active ? 600 : 400,
      letterSpacing: "0.05em", textTransform: "uppercase",
      transition: "color 0.2s",
      borderBottom: active ? "1px solid #f472b6" : "1px solid transparent",
      paddingBottom: "2px",
    }),
    hero: {
      minHeight: "100vh", display: "flex", flexDirection: "column",
      justifyContent: "center", padding: "0 2rem",
      maxWidth: "900px", margin: "0 auto",
    },
    heroEyebrow: {
      fontFamily: "'Courier New', monospace",
      fontSize: "0.85rem", color: "#f472b6",
      letterSpacing: "0.18em", textTransform: "uppercase",
      marginBottom: "1rem",
    },
    heroName: {
      fontFamily: "'Courier New', monospace",
      fontSize: "clamp(2.8rem, 8vw, 6rem)",
      fontWeight: 800, lineHeight: 1.0,
      color: "#f1f5f9", letterSpacing: "-0.03em",
      marginBottom: "1rem",
    },
    heroDivider: {
      width: "60px", height: "3px",
      background: "linear-gradient(90deg, #f472b6, #a855f7)",
      marginBottom: "1.5rem", borderRadius: "2px",
    },
    heroDesc: {
      fontSize: "1.15rem", color: "#94a3b8", lineHeight: 1.8,
      maxWidth: "560px", marginBottom: "2.5rem",
    },
    heroButtons: { display: "flex", gap: "1rem", flexWrap: "wrap" },
    btnPrimary: {
      padding: "0.75rem 1.75rem",
      background: "linear-gradient(135deg, #f472b6, #a855f7)",
      color: "#fff", border: "none", borderRadius: "6px",
      fontWeight: 600, fontSize: "0.9rem", cursor: "pointer",
      letterSpacing: "0.04em",
    },
    btnOutline: {
      padding: "0.75rem 1.75rem",
      background: "transparent",
      color: "#f472b6", border: "1px solid #f472b6", borderRadius: "6px",
      fontWeight: 600, fontSize: "0.9rem", cursor: "pointer",
      letterSpacing: "0.04em",
    },
    section: {
      maxWidth: "900px", margin: "0 auto",
      padding: "6rem 2rem",
    },
    sectionLabel: {
      fontFamily: "'Courier New', monospace",
      fontSize: "0.8rem", color: "#f472b6",
      letterSpacing: "0.2em", textTransform: "uppercase",
      marginBottom: "0.5rem",
    },
    sectionTitle: {
      fontSize: "2.2rem", fontWeight: 700,
      color: "#f1f5f9", marginBottom: "3rem",
      letterSpacing: "-0.02em",
    },
    card: {
      background: "rgba(30,34,48,0.7)",
      border: "1px solid rgba(244,114,182,0.12)",
      borderRadius: "12px", padding: "1.75rem",
      transition: "border-color 0.2s, transform 0.2s",
    },
    grid2: {
      display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "1.25rem",
    },
    skillCat: {
      fontFamily: "'Courier New', monospace",
      fontSize: "0.75rem", color: "#f472b6",
      letterSpacing: "0.15em", textTransform: "uppercase",
      marginBottom: "0.75rem",
    },
    skillPill: {
      display: "inline-block",
      background: "rgba(244,114,182,0.08)",
      border: "1px solid rgba(244,114,182,0.2)",
      color: "#cbd5e1", borderRadius: "20px",
      fontSize: "0.8rem", padding: "0.3rem 0.85rem",
      margin: "0.25rem",
    },
    timeline: { borderLeft: "1px solid rgba(244,114,182,0.25)", paddingLeft: "2rem" },
    timelineDot: {
      width: "10px", height: "10px",
      background: "#f472b6", borderRadius: "50%",
      position: "absolute", left: "-2.55rem", top: "4px",
    },
    timelineItem: { position: "relative", marginBottom: "2.5rem" },
    timelineDate: {
      fontFamily: "'Courier New', monospace",
      fontSize: "0.78rem", color: "#f472b6",
      letterSpacing: "0.1em", marginBottom: "0.35rem",
    },
    timelineTitle: {
      fontSize: "1.1rem", fontWeight: 700,
      color: "#f1f5f9", marginBottom: "0.2rem",
    },
    timelineOrg: { fontSize: "0.9rem", color: "#94a3b8", marginBottom: "0.6rem" },
    tag: {
      display: "inline-block", background: "rgba(168,85,247,0.12)",
      border: "1px solid rgba(168,85,247,0.25)",
      color: "#c4b5fd", borderRadius: "4px",
      fontSize: "0.75rem", padding: "0.2rem 0.6rem", marginRight: "0.4rem",
    },
    projectCard: {
      background: "rgba(30,34,48,0.7)",
      border: "1px solid rgba(244,114,182,0.12)",
      borderRadius: "12px", padding: "2rem",
      marginBottom: "1.5rem",
    },
    projectTitle: {
      fontSize: "1.25rem", fontWeight: 700,
      color: "#f1f5f9", marginBottom: "0.5rem",
    },
    projectLink: {
      fontFamily: "'Courier New', monospace",
      fontSize: "0.78rem", color: "#f472b6",
      textDecoration: "none", display: "block",
      marginBottom: "1rem", opacity: 0.85,
    },
    projectDesc: { fontSize: "0.9rem", color: "#94a3b8", lineHeight: 1.8 },
    contactGrid: {
      display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "1rem",
    },
    contactItem: {
      background: "rgba(30,34,48,0.7)",
      border: "1px solid rgba(244,114,182,0.12)",
      borderRadius: "10px", padding: "1.5rem",
      textAlign: "center",
    },
    contactLabel: {
      fontFamily: "'Courier New', monospace",
      fontSize: "0.7rem", color: "#f472b6",
      letterSpacing: "0.15em", textTransform: "uppercase",
      marginBottom: "0.5rem",
    },
    contactValue: { fontSize: "0.9rem", color: "#e2e8f0", wordBreak: "break-all" },
    footer: {
      textAlign: "center", padding: "2rem",
      borderTop: "1px solid rgba(244,114,182,0.1)",
      color: "#475569", fontSize: "0.8rem",
      fontFamily: "'Courier New', monospace",
    },
  };

  return (
    <div style={styles.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        @keyframes blink { 50% { opacity: 0; } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .card-hover:hover { border-color: rgba(244,114,182,0.4) !important; transform: translateY(-3px); }
        a { color: inherit; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0f1117; }
        ::-webkit-scrollbar-thumb { background: rgba(244,114,182,0.3); border-radius: 3px; }
        .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; padding: 4px; }
        .hamburger span { width: 22px; height: 2px; background: #f472b6; border-radius: 2px; }
        @media (max-width: 640px) {
          .nav-links { display: none !important; }
          .nav-links.open { display: flex !important; flex-direction: column; position: fixed;
            top: 60px; left: 0; right: 0; background: rgba(15,17,23,0.98);
            padding: 1.5rem 2rem; gap: 1.25rem; border-bottom: 1px solid rgba(244,114,182,0.15); }
          .hamburger { display: flex !important; }
        }
      `}</style>

      {/* Nav */}
      <nav style={styles.nav}>
        <div style={styles.navBrand}>AB.dev</div>
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span/><span/><span/>
        </div>
        <ul className={`nav-links${menuOpen ? " open" : ""}`} style={styles.navLinks}>
          {NAV_LINKS.map((l) => (
            <li key={l} style={styles.navLink(activeSection === l)} onClick={() => scrollTo(l)}>
              {l}
            </li>
          ))}
        </ul>
      </nav>

      {/* Hero */}
      <section id="about" style={styles.hero}>
        <div style={styles.heroEyebrow}>👋 Hello, I'm</div>
        <h1 style={styles.heroName}>Aayusha<br />Bhattarai</h1>
        <div style={styles.heroDivider} />
        <p style={styles.heroDesc}>
          <TypewriterText texts={["Graphic Designer", "Front-End Developer", "BIT Student", "ML Enthusiast"]} />
          <br /><br />
          Sixth-semester BIT student blending design intuition with engineering curiosity. I craft interfaces,
          tell visual stories, and build models that solve real problems.
        </p>
        <div style={styles.heroButtons}>
          <button style={styles.btnPrimary} onClick={() => scrollTo("Projects")}>View Projects</button>
          <button style={styles.btnOutline} onClick={() => scrollTo("Contact")}>Get in Touch</button>
        </div>
        {/* Floating decoration */}
        <div style={{
          position: "absolute", right: "8%", top: "30%",
          fontFamily: "'Courier New', monospace", fontSize: "0.75rem",
          color: "rgba(244,114,182,0.2)", lineHeight: 2,
          animation: "float 4s ease-in-out infinite",
          display: window.innerWidth > 768 ? "block" : "none",
          userSelect: "none",
        }}>
          {`<designer />`}<br/>{`<developer />`}<br/>{`<creator />`}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" style={{ background: "rgba(244,114,182,0.03)", borderTop: "1px solid rgba(244,114,182,0.08)", borderBottom: "1px solid rgba(244,114,182,0.08)" }}>
        <div style={styles.section}>
          <FadeIn>
            <div style={styles.sectionLabel}>What I work with</div>
            <div style={styles.sectionTitle}>Skills & Tools</div>
          </FadeIn>
          <div style={styles.grid2}>
            {SKILLS.map((s, i) => (
              <FadeIn key={s.category} delay={i * 80}>
                <div className="card-hover" style={styles.card}>
                  <div style={styles.skillCat}>{s.category}</div>
                  <div>{s.items.map((item) => <span key={item} style={styles.skillPill}>{item}</span>)}</div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={320}>
            <div style={{ marginTop: "3rem" }}>
              <div style={styles.sectionLabel}>Certifications</div>
              <div style={{ ...styles.grid2, marginTop: "1rem" }}>
                {CERTS.map((c, i) => (
                  <div key={i} className="card-hover" style={{ ...styles.card, display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                    <span style={{ color: "#f472b6", fontSize: "1.1rem", marginTop: "1px" }}>◈</span>
                    <span style={{ fontSize: "0.88rem", color: "#cbd5e1", lineHeight: 1.6 }}>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Experience & Education */}
      <section id="experience">
        <div style={styles.section}>
          <FadeIn>
            <div style={styles.sectionLabel}>Background</div>
            <div style={styles.sectionTitle}>Experience & Education</div>
          </FadeIn>

          <div style={styles.grid2}>
            <FadeIn delay={80}>
              <div>
                <div style={{ ...styles.skillCat, marginBottom: "1.5rem" }}>Work Experience</div>
                <div style={styles.timeline}>
                  <div style={styles.timelineItem}>
                    <div style={styles.timelineDot} />
                    <div style={styles.timelineDate}>Apr 2024 – May 2025</div>
                    <div style={styles.timelineTitle}>Graphic Designer</div>
                    <div style={styles.timelineOrg}>S.S. Montessori Pre School · Naya Thimi</div>
                    <span style={styles.tag}>Visual Design</span>
                    <span style={styles.tag}>Branding</span>
                  </div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={160}>
              <div>
                <div style={{ ...styles.skillCat, marginBottom: "1.5rem" }}>Education</div>
                <div style={styles.timeline}>
                  <div style={styles.timelineItem}>
                    <div style={styles.timelineDot} />
                    <div style={styles.timelineDate}>Nov 2023 – Present</div>
                    <div style={styles.timelineTitle}>BIT (Bachelor of IT)</div>
                    <div style={styles.timelineOrg}>Texas International College of IT and Management · Sifal, KTM</div>
                    <span style={styles.tag}>6th Semester</span>
                  </div>
                  <div style={styles.timelineItem}>
                    <div style={styles.timelineDot} />
                    <div style={styles.timelineDate}>Jul 2021 – Apr 2023</div>
                    <div style={styles.timelineTitle}>High School (Science)</div>
                    <div style={styles.timelineOrg}>Himalayan Whitehouse International College · Tinkune, KTM</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" style={{ background: "rgba(244,114,182,0.03)", borderTop: "1px solid rgba(244,114,182,0.08)", borderBottom: "1px solid rgba(244,114,182,0.08)" }}>
        <div style={styles.section}>
          <FadeIn>
            <div style={styles.sectionLabel}>What I've built</div>
            <div style={styles.sectionTitle}>Projects</div>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="card-hover" style={styles.projectCard}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem" }}>
                <div>
                  <div style={{ ...styles.tag, marginBottom: "0.75rem" }}>Mar 2026</div>
                  <div style={styles.projectTitle}>Breast Cancer Mortality Prediction (5-Year)</div>
                </div>
                <a href="https://github.com/aayushabhattarai123/breast-cancer-webapp" target="_blank" rel="noreferrer" style={{ ...styles.btnOutline, fontSize: "0.78rem", padding: "0.5rem 1rem", whiteSpace: "nowrap" }}>
                  GitHub →
                </a>
              </div>
              <a href="https://github.com/aayushabhattarai123/breast-cancer-webapp" target="_blank" rel="noreferrer" style={styles.projectLink}>
                github.com/aayushabhattarai123/breast-cancer-webapp
              </a>
              <p style={styles.projectDesc}>
                A predictive modeling framework to estimate 5-year patient mortality risk using machine learning and
                survival analysis. The system identifies high-risk patient cohorts based on clinical features,
                biomarkers, and demographic data — supporting early clinical risk stratification and resource allocation.
              </p>
              <div style={{ marginTop: "1.25rem" }}>
                {["Python", "Machine Learning", "Survival Analysis", "Healthcare AI"].map((t) => (
                  <span key={t} style={styles.tag}>{t}</span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <div style={styles.section}>
          <FadeIn>
            <div style={styles.sectionLabel}>Let's connect</div>
            <div style={styles.sectionTitle}>Get in Touch</div>
          </FadeIn>
          <FadeIn delay={80}>
            <div style={styles.contactGrid}>
              {[
                { label: "Email", value: "aayushabhattarai42@gmail.com" },
                { label: "Phone", value: "+977 9817099459" },
                { label: "Location", value: "Chabahil, Kathmandu" },
                { label: "GitHub", value: "aayushabhattarai123" },
              ].map((c) => (
                <div key={c.label} className="card-hover" style={styles.contactItem}>
                  <div style={styles.contactLabel}>{c.label}</div>
                  <div style={styles.contactValue}>{c.value}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <footer style={styles.footer}>
        <span style={{ color: "#f472b6" }}>Aayusha Bhattarai</span> · Designed & built with React · 2026
      </footer>
    </div>
  );
}
