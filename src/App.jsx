import { useState, useEffect, useRef, useCallback } from "react";

const PROJECTS = [
  {
    id: "era", tag: "0-to-1 Product \u00b7 MCP Servers \u00b7 Matching Algorithm", title: "ERA Recruiting + SyncUp Sports", subtitle: "AI-Powered College Softball Recruiting Platform", color: "#E8553A", glow: "232,85,58",
    description: "A complete product built from scratch: a concierge recruiting service for college softball pitchers, powered by an 8-dimension cultural fit matching platform, automated roster scraping infrastructure, program intelligence database, and five MCP analytics servers providing transfer, workload, roster, coaching, and development intelligence.",
    problem: "College softball recruiting is a $400M+ industry dominated by self-service profile platforms that charge families $2,000\u2013$6,000 for a profile page and a database login, then leave them to navigate recruiting alone. 87% of travel ball families believe their daughter will play college softball. Only 8% actually do. Profile platforms optimize for enrollment volume, not placement outcomes. Recruiting is fundamentally a relationship business: coaches respond to direct outreach from trusted contacts, not profile database browsing.",
    approach: "I identified a market gap between self-service platforms and full-service recruiting agencies, then built three interdependent layers. First, the service model: a concierge recruiting operation where two former college coaches personally call programs, send athlete film, and deliver weekly progress reports. Second, the SyncUp Sports technology platform: an 8-dimension cultural fit matching system, automated roster scraping across D1/D2/D3/NAIA/JUCO programs, and a proprietary program intelligence database. Third, five MCP analytics servers that give advisors real-time intelligence on transfer portal activity, pitching workload patterns, roster composition, coach turnover trends, and player development trajectories.",
    architecture: [
      { label: "8-Dimension Cultural Fit Matching", detail: "Athletes and programs profiled on identical axes: coaching style, feedback preferences, competitive intensity, team culture, academic balance, geographic preference, facility expectations, development philosophy" },
      { label: "Automated Roster Scraping Pipeline", detail: "6 Supabase Edge Functions: individual and batch roster scraping, coach bio extraction, player photo/bio extraction, AI-powered data parsing, program seeding" },
      { label: "5 MCP Analytics Servers (Python)", detail: "Transfer Analytics, Pitching Workload, Roster Analytics, Coach Turnover, Development Analytics: all connected to Supabase for real-time data" },
      { label: "Program Intelligence Database", detail: "Proprietary intel entries with source tracking, confidence levels, red flag documentation, and staff stability scoring" },
    ],
    decisions: ["Designed matching around cultural fit dimensions rather than athletic metrics because the market already optimizes for measurables", "Built narrative fit reports instead of numerical dashboards because the end users are 17-year-old athletes and their parents", "Chose MCP Protocol for analytics servers rather than building into the platform UI because the advisors' primary workflow is conversational", "Qualified the service explicitly on the landing page by stating who it's NOT for, reducing unqualified leads in a capacity-constrained model"],
    stack: ["Next.js", "React", "TypeScript", "Vite", "Supabase", "Python", "MCP Protocol", "Claude API", "Tailwind CSS", "Vercel"],
    metrics: "3 product layers shipped \u00b7 27K+ lines of production code \u00b7 5 MCP analytics servers \u00b7 8-dimension two-sided matching", repo: "https://github.com/kaneisable-1/syncup-sports",
  },
  {
    id: "regulators", tag: "RAG \u00b7 Compliance Engine \u00b7 AI Assistant", title: "Regulators.io", subtitle: "AI-Powered Regulatory Compliance Platform", color: "#00E5A0", glow: "0,229,160",
    description: "An intelligent compliance monitoring system for oil & gas operators that ingests regulatory documents, evaluates wells against configurable rule sets, and surfaces findings through an AI assistant, replacing weeks of manual audit work with continuous, automated oversight.",
    problem: "Regulatory compliance in oil & gas is a manual, error-prone process. Operators manage hundreds of wells across multiple jurisdictions, each with evolving rules. Missing a violation can trigger six-figure fines or environmental damage. Traditional compliance tracking relies on spreadsheets and tribal knowledge.",
    approach: "Rather than building another checklist tool, I designed a system that thinks about compliance the way an experienced landman does: continuously, contextually, and with institutional memory. The platform ingests regulatory documents, chunks and embeds them with pgvector for semantic retrieval, then evaluates every well against a configurable rules engine. When operators have questions, an AI assistant powered by Claude retrieves the most relevant regulatory context and responds with cited sources.",
    architecture: [
      { label: "Data Ingestion Pipeline", detail: "Downloader, Normalizer, Parsers, Upserter: processes regulatory PDFs into chunked, embedded documents stored in Supabase with pgvector" },
      { label: "RAG Assistant", detail: "Semantic search via fn_match_documents RPC, context building, Claude streaming responses with automatic citation extraction" },
      { label: "Rules Evaluation Engine", detail: "JSON Logic runner evaluates operator-level and well-level rules, writes findings, auto-generates remediation tasks, triggers email alerts" },
      { label: "Orphan Well Risk Scorer", detail: "Custom scoring model that binds well + operator + production data to compute abandonment risk with severity classification" },
    ],
    decisions: ["Chose RAG over fine-tuning because regulatory documents change frequently and hallucinated compliance advice is a liability", "Built the rules engine with JSON Logic for non-developer configurability so compliance teams can add new rules without code changes", "Designed the orphan risk scorer as a separate evaluation path because it requires production time-series data that doesn't fit binary pass/fail"],
    stack: ["Next.js 15", "TypeScript", "Supabase + pgvector", "Claude API (Anthropic SDK)", "OpenAI Embeddings", "Stripe", "Vercel"],
    metrics: "Continuous evaluation across all subscribed operators and wells \u00b7 Citation-backed AI responses with source traceability", repo: "https://github.com/kaneisable-1/regulators-io",
  },
  {
    id: "ops-hub", tag: "AI Triage \u00b7 Vision API \u00b7 Workflow Automation", title: "108 Ops Hub", subtitle: "AI-Powered Operations Platform for Elite Athletic Training", color: "#FF6B35", glow: "255,107,53",
    description: "A full-lifecycle operations platform for a premier baseball and softball training academy: from AI-powered lead triage through scheduling, session management, and daily coach briefings. Serves 11 coaches, 6 staff, and hundreds of athletes across multiple program types.",
    problem: "108 Performance receives leads across DMs, texts, calls, and social media, each containing unstructured information about athletes, parents, skill levels, and program interests. The sales team was manually reading every message, classifying urgency, and entering data into a CRM. Coaches received no structured preparation for their daily athlete sessions.",
    approach: "I designed three distinct AI integration points, each solving a different operational bottleneck. The lead triage system uses Claude's vision API to analyze screenshots of DMs alongside text, extracting structured contact data, classifying temperature and intent, scoring fit, and routing to the appropriate queue in a single API call. The session notes parser takes free-form coach dictation and extracts structured drills, observations, effective cues, and concerns. The briefing generator assembles each coach's daily schedule with progressive-disclosure athlete dossiers.",
    architecture: [
      { label: "AI Lead Triage (Text + Vision)", detail: "Multi-modal Claude API call processes text or screenshots, extracts contact/athlete data, classifies temperature, fit, intent, routes to queue, creates CRM contact, triggers alerts" },
      { label: "AI Session Note Parser", detail: "Coach submits raw notes, Claude extracts structured data (drills, observations, effective cues, recommendations, concerns), persisted with ai_parsed_at timestamp" },
      { label: "Daily Briefing Generator", detail: "Fetches coach schedule, groups by coach, generates structured dossiers with morning/afternoon blocks, delivers via SMS, email, Discord" },
      { label: "Constraint-Based Scheduling", detail: "Rule engine with eligibility, availability checks, ranking algorithm, and validation for 11 coaches across 2 daily blocks with tier constraints" },
    ],
    decisions: ["Used Claude's vision API for lead triage because sales staff capture leads as screenshots from Instagram DMs, not as text", "Built session parsing as async fire-and-forget after note save, with idempotency checks so coaches don't wait for AI processing", "Chose rule-based greedy scheduling over AI because with 11 coaches and <20 daily athletes, interpretable rules matter more than optimization"],
    stack: ["Next.js 15", "React 19", "TypeScript", "Supabase", "Claude API (Vision + Text)", "GoHighLevel CRM", "n8n", "Twilio", "Discord", "Vercel"],
    metrics: "3 distinct AI integration points \u00b7 11 coaches served daily \u00b7 Multi-channel notification pipeline", repo: "https://github.com/kaneisable-1/108-ops-hub",
  },
  {
    id: "syncup", tag: "Matching Algorithm \u00b7 Analytics \u00b7 Two-Sided Platform", title: "SyncUp Sports", subtitle: "Athlete-Program Cultural Fit Matching Platform", color: "#CCFF00", glow: "204,255,0",
    description: "A two-sided matching platform connecting college softball athletes with programs based on cultural and coaching fit across 8 dimensions, replacing the spreadsheet-and-gut-feel approach to recruiting with data-driven narrative fit reports.",
    problem: "College softball recruiting is broken. Athletes choose programs based on campus visits and coach personality: superficial signals that don't predict whether an athlete will thrive in a program's specific culture. Transfer rates are climbing because the real fit dimensions aren't evaluated systematically.",
    approach: "I designed an 8-dimension assessment framework that profiles both athletes AND programs on the same axes: coaching style, feedback preferences, competitive intensity, team culture, academic balance, geographic preference, facility expectations, and development philosophy. The proprietary matching algorithm calculates alignment scores across all dimensions, generates narrative reports (not spreadsheets), and surfaces strengths, concerns, and suggested visit questions for each match.",
    architecture: [
      { label: "8-Dimension Assessment Engine", detail: "Athlete and program profiles scored on identical dimensions for true two-sided matching" },
      { label: "Matching Algorithm", detail: "Weighted dimensional alignment scoring with confidence classification and auto-generated narrative recommendations" },
      { label: "Analytics Suite", detail: "Find Your Fit Report, Program Profile Report, State Pipeline Report, Opportunity Finder, all with PDF export" },
      { label: "Program Intel Dashboard", detail: "Proprietary intelligence entries per program with bulk scraper interface, roster analysis, and coach profile management" },
    ],
    decisions: ["Chose narrative reports over numerical dashboards because the target users (17-year-old athletes and their parents) need stories, not data tables", "Built two-sided profiling because one-sided matching produces the same bad outcomes as the current system", "Designed for PDF export as a first-class feature because recruiting decisions happen offline, in family conversations and campus visits"],
    stack: ["React 18", "TypeScript", "Vite", "Supabase", "TanStack Query", "shadcn/ui", "Tailwind CSS", "html2canvas + jsPDF"],
    metrics: "8-dimension cultural fit profiling \u00b7 Two-sided matching \u00b7 Narrative fit reports with PDF export", repo: "https://github.com/kaneisable-1/syncup-sports",
  },
];

function useReveal() { const ref = useRef(null); const [v, setV] = useState(false); useEffect(() => { const el = ref.current; if (!el) return; const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold: 0.15 }); obs.observe(el); return () => obs.disconnect(); }, []); return [ref, v]; }

function Reveal({ children, delay = 0, className = "" }) { const [ref, v] = useReveal(); return (<div ref={ref} className={className} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0) scale(1)" : "translateY(24px) scale(0.985)", transition: `opacity 0.8s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.8s cubic-bezier(.22,1,.36,1) ${delay}s` }}>{children}</div>); }

function StatCounter({ n, label }) { const [ref, v] = useReveal(); const [d, setD] = useState("0"); const num = n.replace(/[^0-9]/g, ""); const sfx = n.replace(/[0-9]/g, ""); useEffect(() => { if (!v) return; if (!/^\d+$/.test(num)) { setD(num); return; } const end = parseInt(num); const s = performance.now(); const tick = (now) => { const t = Math.min((now - s) / 1200, 1); setD(String(Math.round((1 - Math.pow(1 - t, 4)) * end))); if (t < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }, [v, num]); return (<div ref={ref} style={{ textAlign: "center", flex: "1 1 140px" }}><div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 40, fontWeight: 500, color: "#F5F5F0", letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>{d}{sfx}</div><div style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 500, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginTop: 6 }}>{label}</div></div>); }

function ModalSection({ color, label, children }) { return (<div style={{ marginBottom: 32 }}><div style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color, marginBottom: 12, fontWeight: 500 }}>{label}</div>{children}</div>); }

function ProjectModal({ project: p, onClose }) {
  useEffect(() => { document.body.style.overflow = "hidden"; const h = (e) => { if (e.key === "Escape") onClose(); }; window.addEventListener("keydown", h); return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", h); }; }, [onClose]);
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", display: "flex", alignItems: "flex-start", justifyContent: "center", overflowY: "auto", padding: "60px 20px", animation: "modalIn 0.3s ease" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: 800, width: "100%", background: "rgba(12,12,12,0.85)", backdropFilter: "blur(40px)", WebkitBackdropFilter: "blur(40px)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "56px 48px", animation: "slideUp 0.4s cubic-bezier(.22,1,.36,1)", position: "relative" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 20, right: 24, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "50%", color: "rgba(255,255,255,0.7)", fontSize: 18, cursor: "pointer", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>{"\u00d7"}</button>
        <div style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: p.color, marginBottom: 16 }}>{p.tag}</div>
        <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 36, fontWeight: 600, color: "#F5F5F0", lineHeight: 1.15, marginBottom: 6, letterSpacing: "-0.025em" }}>{p.title}</h2>
        <p style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", marginBottom: 40 }}>{p.subtitle}</p>
        <ModalSection color={p.color} label="The Problem"><p style={{ fontSize: 14.5, lineHeight: 1.75, color: "rgba(255,255,255,0.75)" }}>{p.problem}</p></ModalSection>
        <ModalSection color={p.color} label="My Approach"><p style={{ fontSize: 14.5, lineHeight: 1.75, color: "rgba(255,255,255,0.75)" }}>{p.approach}</p></ModalSection>
        <ModalSection color={p.color} label="System Architecture">
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {p.architecture.map((a, i) => (<div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: "16px 20px", borderLeft: `2px solid ${p.color}` }}><div style={{ fontWeight: 600, fontSize: 13, color: "rgba(255,255,255,0.85)", marginBottom: 4 }}>{a.label}</div><div style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.6 }}>{a.detail}</div></div>))}
          </div>
        </ModalSection>
        <ModalSection color={p.color} label="Key Product Decisions">
          {p.decisions.map((d, i) => (<div key={i} style={{ display: "flex", gap: 12, marginBottom: 12 }}><span style={{ fontFamily: "monospace", fontSize: 11, color: p.color, background: `rgba(${p.glow},0.1)`, borderRadius: 4, padding: "2px 7px", marginTop: 2, flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</span><span style={{ fontSize: 14, color: "rgba(255,255,255,0.75)", lineHeight: 1.65 }}>{d}</span></div>))}
        </ModalSection>
        <ModalSection color={p.color} label="Tech Stack">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{p.stack.map((s, i) => (<span key={i} style={{ fontFamily: "monospace", fontSize: 11, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 999, padding: "4px 12px", color: "rgba(255,255,255,0.7)" }}>{s}</span>))}</div>
        </ModalSection>
        <ModalSection color={p.color} label="Impact"><p style={{ fontSize: 14.5, lineHeight: 1.75, color: "rgba(255,255,255,0.75)" }}>{p.metrics}</p></ModalSection>
        <div style={{ marginTop: 40 }}><a href={p.repo} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, fontWeight: 600, background: p.color, color: "#000", borderRadius: 999, padding: "12px 28px", textDecoration: "none", display: "inline-block" }}>View Source Code {"\u2192"}</a></div>
      </div>
    </div>
  );
}

function smoothScrollTo(id) { const el = document.getElementById(id); if (!el) return; const y = el.getBoundingClientRect().top + window.scrollY - 80; const s = window.scrollY; const d = y - s; const st = performance.now(); const tick = (now) => { const t = Math.min((now - st) / 900, 1); window.scrollTo(0, s + d * (1 - Math.pow(1 - t, 5))); if (t < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState(null);
  const [navScrolled, setNavScrolled] = useState(false);
  useEffect(() => { const h = () => setNavScrolled(window.scrollY > 60); window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);
  const navClick = useCallback((e, id) => { e.preventDefault(); smoothScrollTo(id); }, []);

  return (
    <div style={{ background: "#000", minHeight: "100vh", color: "#F5F5F0", fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        @keyframes modalIn{from{opacity:0}to{opacity:1}}
        @keyframes slideUp{from{opacity:0;transform:translateY(20px) scale(0.98)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes grain{0%,100%{transform:translate(0,0)}10%{transform:translate(-5%,-10%)}50%{transform:translate(-10%,5%)}90%{transform:translate(-3%,8%)}}
        *{box-sizing:border-box;margin:0;padding:0}
        ::selection{background:#CCFF00;color:#000}
        a{color:inherit}
      `}</style>

      {/* Grain */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999, opacity: 0.018, mixBlendMode: "overlay", backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, animation: "grain 8s steps(10) infinite" }} />

      {/* NAV (Apple pill) */}
      <nav style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 100, maxWidth: 680, width: "calc(100% - 40px)", padding: "0 28px", height: 48, display: "flex", alignItems: "center", justifyContent: "space-between", background: navScrolled ? "rgba(20,20,20,0.65)" : "rgba(20,20,20,0.3)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", border: `1px solid rgba(255,255,255,${navScrolled ? "0.1" : "0.05"})`, borderRadius: 999, transition: "all 0.4s cubic-bezier(.22,1,.36,1)" }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 500, color: "#F5F5F0", letterSpacing: 0.5 }}>GW</div>
        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {[["projects","Projects"],["approach","Approach"],["toolstack","Toolstack"],["contact","Contact"]].map(([id,label]) => (
            <a key={id} href={`#${id}`} onClick={(e) => navClick(e, id)} style={{ fontSize: 12, fontWeight: 500, color: "rgba(255,255,255,0.65)", textDecoration: "none", transition: "color 0.2s" }} onMouseOver={e => e.currentTarget.style.color = "rgba(255,255,255,0.9)"} onMouseOut={e => e.currentTarget.style.color = "rgba(255,255,255,0.65)"}>{label}</a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "140px 48px 100px", maxWidth: 1200, margin: "0 auto" }}>
        <Reveal><div style={{ width: 56, height: 2, background: "#CCFF00", marginBottom: 48, borderRadius: 1 }} /></Reveal>
        <Reveal delay={0.05}><div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,0.45)", marginBottom: 28 }}>AI Product Manager {"\u00b7"} Builder {"\u00b7"} Operator</div></Reveal>
        <Reveal delay={0.1}><h1 style={{ fontSize: "clamp(52px, 8vw, 96px)", fontWeight: 600, lineHeight: 1.05, marginBottom: 32, maxWidth: 900, letterSpacing: "-0.035em" }}>I build <span style={{ color: "#CCFF00" }}>AI products</span> that solve real operational problems.</h1></Reveal>
        <Reveal delay={0.15}><p style={{ fontSize: 17, lineHeight: 1.7, color: "rgba(255,255,255,0.6)", maxWidth: 560, marginBottom: 48 }}>Product manager turned AI builder. I've shipped production RAG systems, multi-modal AI triage pipelines, and automated compliance engines: not as demos, but as tools real teams use daily.</p></Reveal>
        <Reveal delay={0.2}>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href="#projects" onClick={(e) => navClick(e, "projects")} style={{ fontSize: 13, fontWeight: 600, background: "#F5F5F0", color: "#000", borderRadius: 999, padding: "12px 28px", textDecoration: "none", transition: "transform 0.3s cubic-bezier(.22,1,.36,1), box-shadow 0.3s" }} onMouseOver={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(204,255,0,0.12)"; }} onMouseOut={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>View Projects</a>
            <a href="#contact" onClick={(e) => navClick(e, "contact")} style={{ fontSize: 13, fontWeight: 500, background: "transparent", color: "rgba(255,255,255,0.7)", borderRadius: 999, padding: "12px 28px", textDecoration: "none", border: "1px solid rgba(255,255,255,0.12)", transition: "border-color 0.2s, color 0.2s" }} onMouseOver={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.color = "rgba(255,255,255,0.8)"; }} onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}>Get in Touch</a>
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <div style={{ display: "flex", marginTop: 100, paddingTop: 40, borderTop: "1px solid rgba(255,255,255,0.06)", flexWrap: "wrap", gap: 8 }}>
            {[{ n: "4", label: "AI Products Shipped" }, { n: "73K+", label: "Lines of Production Code" }, { n: "5", label: "MCP Analytics Servers" }, { n: "9", label: "Claude / AI Integrations" }].map((s, i) => <StatCounter key={i} {...s} />)}
          </div>
        </Reveal>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "140px 48px 160px", maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 16 }}>Featured Work</div>
          <h2 style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 600, marginBottom: 72, letterSpacing: "-0.03em" }}>Projects I've Built</h2>
        </Reveal>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <div onClick={() => setActiveProject(p)} style={{ background: "rgba(255,255,255,0.02)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 20, padding: "56px 48px", minHeight: 300, cursor: "pointer", transition: "transform 0.4s cubic-bezier(.22,1,.36,1), box-shadow 0.4s, border-color 0.4s", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center" }}
                onMouseOver={e => { e.currentTarget.style.transform = "translateY(-4px) scale(1.005)"; e.currentTarget.style.boxShadow = `0 32px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(${p.glow},0.12)`; e.currentTarget.style.borderColor = `rgba(${p.glow},0.15)`; }}
                onMouseOut={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)"; }}>
                <div style={{ position: "absolute", top: 0, left: 48, right: 48, height: 1, background: `linear-gradient(90deg, transparent, rgba(${p.glow},0.3), transparent)` }} />
                <div style={{ position: "absolute", top: -120, left: "50%", transform: "translateX(-50%)", width: 400, height: 300, background: `radial-gradient(ellipse, rgba(${p.glow},0.06), transparent 70%)`, pointerEvents: "none" }} />
                <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 24 }}>
                  <div style={{ flex: 1, minWidth: 280 }}>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: p.color, marginBottom: 16, opacity: 0.8 }}>{p.tag}</div>
                    <h3 style={{ fontSize: 28, fontWeight: 600, marginBottom: 8, color: "#F5F5F0", letterSpacing: "-0.02em" }}>{p.title}</h3>
                    <p style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", marginBottom: 20 }}>{p.subtitle}</p>
                    <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,0.7)", maxWidth: 540 }}>{p.description}</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: p.color, alignSelf: "center", flexShrink: 0, opacity: 0.7 }}>View Case Study {"\u2192"}</div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 28, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.04)", position: "relative" }}>
                  {p.stack.slice(0, 6).map((s, j) => (<span key={j} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 999, padding: "3px 10px", color: "rgba(255,255,255,0.65)" }}>{s}</span>))}
                  {p.stack.length > 6 && <span style={{ fontFamily: "monospace", fontSize: 10, color: "rgba(255,255,255,0.4)", padding: "3px 6px" }}>+{p.stack.length - 6}</span>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* APPROACH */}
      <section id="approach" style={{ padding: "140px 48px 160px", maxWidth: 1200, margin: "0 auto", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <Reveal>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 16 }}>How I Think</div>
          <h2 style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 600, marginBottom: 72, letterSpacing: "-0.03em" }}>What I Bring to AI Product Roles</h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {[
            { icon: "\u25c6", title: "0-to-1 Product Builder", body: "ERA Recruiting isn't a side project. It's a business I built from market identification through technology platform to paying customers. Landing page, pricing model, matching algorithm, MCP analytics servers, automated data pipelines.", color: "#E8553A" },
            { icon: "\u25c8", title: "I Build, Not Just Spec", body: "Every project in this portfolio is working software I shipped. Not wireframes, not PRDs, not concept decks. I use AI coding tools to go from problem to production, evaluating AI capabilities through direct experience.", color: "#00E5A0" },
            { icon: "\u25c7", title: "Systems Over Features", body: "The Regulators.io evaluation engine doesn't just flag violations. It creates findings, generates remediation tasks, triggers alerts, and tracks resolution. I design for the full lifecycle.", color: "#FF6B35" },
            { icon: "\u25b3", title: "Product Decisions, Not Tech Demos", body: "Every architecture choice has a product rationale. RAG over fine-tuning because hallucinated compliance advice is a liability. Vision API because sales staff capture leads as screenshots. MCP servers because advisors work conversationally.", color: "#CCFF00" },
            { icon: "\u25cb", title: "Knows When NOT to Use AI", body: "108 Ops Hub's scheduling system is deliberately rule-based, not AI-powered. With 11 coaches and <20 daily athletes, interpretable deterministic rules matter more than optimization. Demonstrating restraint about AI is harder, and more valuable, than applying it everywhere.", color: "#8B5CF6" },
          ].map((c, i) => (
            <Reveal key={i} delay={i * 0.06}><div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 16, padding: "40px 32px", height: "100%", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}>
              <div style={{ fontSize: 24, color: c.color, marginBottom: 20, opacity: 0.7 }}>{c.icon}</div>
              <h3 style={{ fontSize: 17, fontWeight: 600, color: "rgba(255,255,255,0.9)", marginBottom: 12, letterSpacing: "-0.01em" }}>{c.title}</h3>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.6)" }}>{c.body}</p>
            </div></Reveal>
          ))}
        </div>
        {/* AI Patterns */}
        <div style={{ marginTop: 120 }}>
          <Reveal><div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 16 }}>Technical Depth</div><h2 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 600, marginBottom: 48, letterSpacing: "-0.03em" }}>AI Patterns I've Shipped</h2></Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
            {[
              { label: "Retrieval-Augmented Generation", sub: "pgvector \u00b7 semantic search \u00b7 citations", color: "#00E5A0" },
              { label: "Multi-Modal AI (Vision + Text)", sub: "screenshot analysis \u00b7 structured extraction", color: "#FF6B35" },
              { label: "MCP Analytics Servers", sub: "5 Python servers \u00b7 real-time data", color: "#E8553A" },
              { label: "AI Triage & Classification", sub: "lead scoring \u00b7 intent detection \u00b7 routing", color: "#CCFF00" },
              { label: "Streaming LLM Responses", sub: "Anthropic SDK \u00b7 chunked delivery", color: "#8B5CF6" },
              { label: "Dimensional Matching Algorithm", sub: "8-axis cultural fit \u00b7 two-sided profiling", color: "#FF006E" },
              { label: "Unstructured to Structured Parsing", sub: "free-form notes \u00b7 AI bio extraction", color: "#00B4D8" },
              { label: "Automated Data Pipelines", sub: "roster scraping \u00b7 edge functions \u00b7 retry", color: "#FB5607" },
              { label: "Evaluation & Rules Engines", sub: "JSON Logic \u00b7 finding pipelines", color: "#3A86FF" },
              { label: "AI-Augmented Workflows", sub: "n8n \u00b7 webhooks \u00b7 CRM sync", color: "#06D6A0" },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.03}><div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)", borderRadius: 12, padding: "20px 18px", borderTop: `1.5px solid ${item.color}` }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.8)", marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.45)", lineHeight: 1.5 }}>{item.sub}</div>
              </div></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLSTACK */}
      <section id="toolstack" style={{ padding: "140px 48px 160px", maxWidth: 1200, margin: "0 auto", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <Reveal>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 16 }}>The Lemkin Test</div>
          <h2 style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 600, marginBottom: 16, letterSpacing: "-0.03em" }}>28+ AI Tools in Active Deployment</h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.65)", maxWidth: 600, lineHeight: 1.7, marginBottom: 56 }}>"What commercial AI tool or agent have you brought into your organization this month?" Here is every tool I use, build with, and ship to production.</p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {[
            { label: "LLMs & AI Assistants", color: "#818CF8", tools: ["Claude (Anthropic)", "ChatGPT / GPT-4o", "Gemini", "Grok (xAI)", "Perplexity"] },
            { label: "AI Development", color: "#34D399", tools: ["Cursor (primary IDE)", "Lovable", "Replit Agent", "GitHub Copilot", "Claude Code (CLI)", "Bolt.new"] },
            { label: "AI Automation", color: "#FBBF24", tools: ["n8n (production)", "Zapier / Zapier AI", "Make (Integromat)"] },
            { label: "AI Creative", color: "#F87171", tools: ["Midjourney", "DALL-E", "ElevenLabs", "Runway", "Gamma"] },
            { label: "Production APIs & SDKs", color: "#A78BFA", tools: ["Anthropic Claude API", "OpenAI Embeddings API", "MCP Protocol (5 servers)"] },
            { label: "AI Infrastructure", color: "#38BDF8", tools: ["Supabase + pgvector", "Vercel", "GoHighLevel CRM", "Twilio", "Discord Webhooks", "Resend"] },
          ].map((g, i) => (
            <Reveal key={i} delay={i * 0.05}><div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 16, padding: "28px 24px", height: "100%", borderTop: `1.5px solid ${g.color}`, backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: g.color, marginBottom: 16, textTransform: "uppercase", letterSpacing: 1, opacity: 0.8 }}>{g.label}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{g.tools.map((t, j) => (<div key={j} style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 4, height: 4, borderRadius: "50%", background: g.color, flexShrink: 0, opacity: 0.5 }} />{t}</div>))}</div>
            </div></Reveal>
          ))}
        </div>
        <Reveal delay={0.3}><div style={{ marginTop: 32, padding: "20px 28px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.8)", marginBottom: 4 }}>11 tools deployed to production. Not sandboxes. Real systems people depend on.</div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.4)" }}>Claude API, OpenAI Embeddings, MCP Protocol, n8n, Supabase + pgvector, Vercel, GoHighLevel, Twilio, Discord, Resend, Cursor</div>
        </div></Reveal>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "140px 48px 160px", maxWidth: 1200, margin: "0 auto", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <Reveal>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 40 }}>
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 16 }}>Let's Talk</div>
              <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 600, maxWidth: 560, lineHeight: 1.12, letterSpacing: "-0.03em" }}>Looking for an AI PM who's <span style={{ color: "#CCFF00" }}>already shipping</span>?</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <a href="mailto:greg@redbirdcos.com" style={{ fontSize: 13, fontWeight: 600, background: "#CCFF00", color: "#000", borderRadius: 999, padding: "12px 32px", textDecoration: "none", textAlign: "center", transition: "transform 0.3s cubic-bezier(.22,1,.36,1), box-shadow 0.3s" }} onMouseOver={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(204,255,0,0.15)"; }} onMouseOut={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>Email Me</a>
              <a href="https://www.linkedin.com/in/gregwiggins/" target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, fontWeight: 500, background: "transparent", color: "rgba(255,255,255,0.7)", borderRadius: 999, padding: "12px 32px", textDecoration: "none", textAlign: "center", border: "1px solid rgba(255,255,255,0.1)", transition: "border-color 0.2s, color 0.2s" }} onMouseOver={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)"; e.currentTarget.style.color = "rgba(255,255,255,0.8)"; }} onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}>LinkedIn</a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "32px 48px", borderTop: "1px solid rgba(255,255,255,0.04)", display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 1200, margin: "0 auto", flexWrap: "wrap", gap: 16 }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{"\u00a9"} {new Date().getFullYear()} {"\u00b7"} Built with conviction</div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.3)" }}>Dallas, TX</div>
      </footer>

      {activeProject && <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />}
    </div>
  );
}
