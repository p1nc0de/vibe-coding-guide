import { useState, useEffect, useRef } from "react";

const SECTIONS = ["wtf", "when", "pros", "cons", "survival", "vibeometer"];

const GlitchText = ({ children, className = "" }) => {
  const [glitch, setGlitch] = useState(false);
  useEffect(() => {
    const id = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150);
    }, 3000 + Math.random() * 4000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={className} style={{
      position: "relative",
      display: "inline-block",
      ...(glitch ? {
        textShadow: "2px 0 #ff00de, -2px 0 #00fff7",
        animation: "none",
        transform: `translate(${Math.random() * 3 - 1}px, ${Math.random() * 2 - 1}px)`
      } : {})
    }}>{children}</span>
  );
};

const TypeWriter = ({ text, speed = 40, onDone }) => {
  const [displayed, setDisplayed] = useState("");
  const idx = useRef(0);
  useEffect(() => {
    idx.current = 0;
    setDisplayed("");
    const id = setInterval(() => {
      idx.current++;
      setDisplayed(text.slice(0, idx.current));
      if (idx.current >= text.length) {
        clearInterval(id);
        onDone?.();
      }
    }, speed);
    return () => clearInterval(id);
  }, [text]);
  return <>{displayed}<span style={{ animation: "blink 1s step-end infinite", borderRight: "2px solid #00fff7" }}>&nbsp;</span></>;
};

const FloatingEmoji = ({ emoji, style }) => (
  <div style={{
    position: "absolute",
    fontSize: "1.8rem",
    animation: "floatUp 6s ease-in infinite",
    opacity: 0.6,
    pointerEvents: "none",
    ...style
  }}>{emoji}</div>
);

const Card = ({ children, glow = "#00fff7", delay = 0, onClick, interactive = false }) => (
  <div onClick={onClick} style={{
    background: "rgba(15, 15, 35, 0.85)",
    border: `1px solid ${glow}33`,
    borderRadius: "16px",
    padding: "28px",
    position: "relative",
    overflow: "hidden",
    cursor: interactive ? "pointer" : "default",
    transition: "all 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
    animation: `fadeSlideUp 0.6s ease-out ${delay}s both`,
    backdropFilter: "blur(10px)",
  }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = interactive ? "translateY(-4px) scale(1.02)" : "translateY(-2px)";
      e.currentTarget.style.borderColor = glow + "88";
      e.currentTarget.style.boxShadow = `0 8px 32px ${glow}22`;
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = "translateY(0) scale(1)";
      e.currentTarget.style.borderColor = glow + "33";
      e.currentTarget.style.boxShadow = "none";
    }}
  >
    <div style={{
      position: "absolute", top: 0, left: 0, right: 0, height: "2px",
      background: `linear-gradient(90deg, transparent, ${glow}, transparent)`
    }} />
    {children}
  </div>
);

const VibeOMeter = () => {
  const questions = [
    { q: "How complex is the project?", a: ["Weekend hack", "Small tool", "Medium app", "Enterprise SaaS"], scores: [10, 7, 3, -5] },
    { q: "Who's going to maintain this?", a: ["Nobody lol", "Just me", "Small team", "Large org"], scores: [10, 6, 0, -8] },
    { q: "How critical is reliability?", a: ["It's a toy", "Nice to have", "People depend on it", "Lives at stake"], scores: [10, 5, -3, -10] },
    { q: "What's the timeline?", a: ["Ship today", "This week", "This month", "This quarter"], scores: [10, 8, 4, -2] },
    { q: "Your testing strategy?", a: ["YOLO", "Click around", "Some tests", "Full CI/CD"], scores: [10, 6, -2, -8] },
    { q: "How do you feel about reading AI code?", a: ["Don't need to", "Skim it", "Review carefully", "Rewrite it all"], scores: [10, 6, 1, -5] },
  ];
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (scoreIdx) => {
    const newAnswers = [...answers, questions[current].scores[scoreIdx]];
    setAnswers(newAnswers);
    if (current < questions.length - 1) {
      setCurrent(c => c + 1);
    } else {
      setShowResult(true);
    }
  };

  const reset = () => { setCurrent(0); setAnswers([]); setShowResult(false); };

  const totalScore = answers.reduce((a, b) => a + b, 0);
  const maxScore = questions.length * 10;
  const pct = Math.round(((totalScore + maxScore) / (maxScore * 2)) * 100);

  const getVerdict = () => {
    if (pct > 80) return { emoji: "🚀", label: "MAXIMUM VIBES", color: "#00ff88", desc: "Ship it yesterday. This is peak vibe coding territory. Fire up Cursor, crank the lo-fi, and let the AI do its thing." };
    if (pct > 60) return { emoji: "✨", label: "GOOD VIBES", color: "#00fff7", desc: "Solid vibe coding candidate. Use AI to scaffold fast, but maybe glance at what it writes. You know, just in case." };
    if (pct > 40) return { emoji: "🤔", label: "MIXED VIBES", color: "#ffaa00", desc: "Proceed with caution. Vibe code the prototype, but refactor before anyone depends on it. Treat AI output as a first draft." };
    if (pct > 20) return { emoji: "⚠️", label: "LOW VIBES", color: "#ff6644", desc: "This needs real engineering. Use AI as a copilot, not the pilot. Review every line. Write tests. Be an adult about it." };
    return { emoji: "🚨", label: "NO VIBES", color: "#ff0044", desc: "Step away from the vibe. This project needs architecture, code review, testing, and probably a team. AI can help, but you need to drive." };
  };

  if (showResult) {
    const v = getVerdict();
    return (
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "4rem", marginBottom: "12px", animation: "pulse 2s ease-in-out infinite" }}>{v.emoji}</div>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "1.6rem", fontWeight: 700, color: v.color, marginBottom: "8px", letterSpacing: "3px" }}>{v.label}</div>
        <div style={{
          width: "100%", height: "12px", background: "rgba(255,255,255,0.08)", borderRadius: "6px",
          margin: "16px 0", overflow: "hidden"
        }}>
          <div style={{
            height: "100%", width: `${pct}%`, borderRadius: "6px",
            background: `linear-gradient(90deg, #ff0044, #ffaa00, #00ff88)`,
            transition: "width 1.5s cubic-bezier(0.23, 1, 0.32, 1)",
          }} />
        </div>
        <div style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", marginBottom: "16px" }}>
          VIBE SCORE: {pct}/100
        </div>
        <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.7, fontSize: "1rem", maxWidth: "500px", margin: "0 auto 24px" }}>{v.desc}</p>
        <button onClick={reset} style={{
          background: "transparent", border: `1px solid ${v.color}66`, color: v.color,
          padding: "10px 28px", borderRadius: "8px", cursor: "pointer",
          fontFamily: "'Space Mono', monospace", fontSize: "0.85rem", letterSpacing: "1px",
          transition: "all 0.3s ease"
        }}
          onMouseEnter={e => { e.currentTarget.style.background = v.color + "15"; e.currentTarget.style.borderColor = v.color; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = v.color + "66"; }}
        >↺ RETAKE</button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", gap: "6px", marginBottom: "24px" }}>
        {questions.map((_, i) => (
          <div key={i} style={{
            flex: 1, height: "4px", borderRadius: "2px",
            background: i < current ? "#00fff7" : i === current ? "#00fff744" : "rgba(255,255,255,0.08)",
            transition: "all 0.4s ease"
          }} />
        ))}
      </div>
      <div style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Space Mono', monospace", fontSize: "0.75rem", marginBottom: "10px", letterSpacing: "2px" }}>
        QUESTION {current + 1}/{questions.length}
      </div>
      <h3 style={{ color: "#fff", fontSize: "1.3rem", marginBottom: "24px", fontWeight: 600 }}>{questions[current].q}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
        {questions[current].a.map((a, i) => (
          <button key={i} onClick={() => handleAnswer(i)} style={{
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff", padding: "14px 16px", borderRadius: "10px", cursor: "pointer",
            fontFamily: "'Space Mono', monospace", fontSize: "0.85rem",
            transition: "all 0.3s ease", textAlign: "left"
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,255,247,0.08)"; e.currentTarget.style.borderColor = "#00fff744"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
          >{a}</button>
        ))}
      </div>
    </div>
  );
};

const prosData = [
  { icon: "⚡", title: "10x Speed", desc: "Go from idea to deployed prototype in hours, not weeks. Perfect for validating concepts before committing engineering time." },
  { icon: "🧠", title: "Lower Barrier", desc: "Non-engineers can build functional tools. Designers ship their own prototypes. PMs build internal dashboards." },
  { icon: "🎯", title: "Rapid Iteration", desc: "Throw it away and regenerate. No sunk cost fallacy when the code costs you 5 minutes of prompting." },
  { icon: "🌊", title: "Creative Flow", desc: "Stay in the product thinking zone. No context-switching between \"what to build\" and \"how to build it.\"" },
  { icon: "💰", title: "Capital Efficient", desc: "Solo builders and small teams can punch way above their weight. Ship MVPs that look like they took a team of 10." },
  { icon: "🔮", title: "Explore Faster", desc: "Try 5 different approaches in the time it'd take to architect one. Let the AI generate options, you pick winners." },
];

const consData = [
  { icon: "🪲", title: "Hidden Bugs", desc: "AI code looks right, passes the vibe check, then silently corrupts data at 3am. You didn't write it, so you don't know where to look." },
  { icon: "🏗️", title: "Tech Debt Factory", desc: "Every vibe-coded module is a future refactoring nightmare. The AI optimizes for \"works now,\" not \"works at scale.\"" },
  { icon: "🎭", title: "Illusion of Understanding", desc: "You shipped it but can't explain it. When it breaks (it will), you're reverse-engineering your own product." },
  { icon: "🔒", title: "Security Blind Spots", desc: "AI doesn't think adversarially. SQL injection, auth bypasses, exposed secrets — the classics are all alive and well in vibe code." },
  { icon: "📈", title: "Doesn't Scale", desc: "What worked for 10 users explodes at 10k. Vibe coding skips the boring parts — caching, pagination, rate limiting — that make things actually work." },
  { icon: "🤝", title: "Collaboration Hell", desc: "No one else can read, review, or extend it. Onboarding a new developer means starting over. Institutional knowledge = zero." },
];

const whenToUse = [
  { scenario: "Internal tools & dashboards", vibe: "high", reason: "Low stakes, small audience, can fix in real-time" },
  { scenario: "Hackathon / demo day", vibe: "max", reason: "It literally just needs to work once on stage" },
  { scenario: "Prototyping & validation", vibe: "high", reason: "Throw-away code that proves a concept fast" },
  { scenario: "Personal projects & side quests", vibe: "max", reason: "Your code, your rules, no one gets hurt" },
  { scenario: "Landing pages & marketing", vibe: "medium", reason: "Looks matter more than architecture here" },
  { scenario: "Client-facing production app", vibe: "low", reason: "Users expect reliability. Bugs cost trust." },
  { scenario: "Payment / financial systems", vibe: "none", reason: "One bug = real money lost. No vibes allowed." },
  { scenario: "Healthcare / safety-critical", vibe: "none", reason: "Please, for the love of everything, no." },
];

const vibeColors = { max: "#00ff88", high: "#00fff7", medium: "#ffaa00", low: "#ff6644", none: "#ff0044" };

const survivalTips = [
  { tip: "Treat AI output as a junior dev's first PR", detail: "Review it. Question it. Don't just ship it because it compiles." },
  { tip: "Vibe code the prototype, engineer the product", detail: "Use vibe coding to explore and validate, then rewrite the parts that matter." },
  { tip: "Keep modules small and isolated", detail: "If each piece is < 200 lines, you can regenerate any module without cascading chaos." },
  { tip: "Write the tests yourself", detail: "The one thing you should never vibe code. Tests are your safety net — weave them by hand." },
  { tip: "Version control religiously", detail: "Commit after every working state. When (not if) something breaks, you need a known-good checkpoint." },
  { tip: "Know your escape velocity", detail: "Set a threshold: if you've prompted the AI 5 times for the same bug, stop and read the code." },
];

export default function VibeCodingGuide() {
  const [activeSection, setActiveSection] = useState("wtf");
  const [revealedCards, setRevealedCards] = useState({});
  const [heroReady, setHeroReady] = useState(false);
  const [hoveredWhen, setHoveredWhen] = useState(null);
  const [expandedTip, setExpandedTip] = useState(null);

  useEffect(() => {
    setTimeout(() => setHeroReady(true), 300);
  }, []);

  const toggleCard = (section, idx) => {
    const key = `${section}-${idx}`;
    setRevealedCards(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const sectionLabels = {
    wtf: "WTF is it", when: "When to use", pros: "Pros",
    cons: "Cons", survival: "Survival Guide", vibeometer: "Vibe-O-Meter"
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#08080f",
      color: "#fff",
      fontFamily: "'Outfit', 'SF Pro Display', -apple-system, sans-serif",
      position: "relative",
      overflow: "hidden"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');
        @keyframes blink { 50% { opacity: 0 } }
        @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(24px) } to { opacity: 1; transform: translateY(0) } }
        @keyframes floatUp { 0% { transform: translateY(100vh) rotate(0deg); opacity: 0 } 10% { opacity: 0.6 } 90% { opacity: 0.6 } 100% { transform: translateY(-100px) rotate(360deg); opacity: 0 } }
        @keyframes pulse { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.1) } }
        @keyframes gradientShift { 0% { background-position: 0% 50% } 50% { background-position: 100% 50% } 100% { background-position: 0% 50% } }
        @keyframes scanline { 0% { transform: translateY(-100%) } 100% { transform: translateY(100vh) } }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        *::-webkit-scrollbar { width: 6px; }
        *::-webkit-scrollbar-track { background: transparent; }
        *::-webkit-scrollbar-thumb { background: #00fff722; border-radius: 3px; }
      `}</style>

      {/* Ambient background */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse at 20% 20%, #0d1b2a33 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, #1a0a2e33 0%, transparent 50%)"
      }} />
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, height: "2px", zIndex: 50, pointerEvents: "none",
        background: "rgba(0,255,247,0.03)",
        animation: "scanline 8s linear infinite"
      }} />

      {/* Floating emoji background */}
      {["✨", "🚀", "💻", "🎵", "⚡", "🔥", "🎯", "🧠"].map((e, i) => (
        <FloatingEmoji key={i} emoji={e} style={{
          left: `${10 + (i * 12) % 85}%`,
          animationDelay: `${i * 0.9}s`,
          fontSize: `${1.2 + Math.random() * 1}rem`,
          opacity: 0.15
        }} />
      ))}

      {/* Navigation */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 40,
        background: "rgba(8, 8, 15, 0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        padding: "0 24px",
      }}>
        <div style={{
          maxWidth: "900px", margin: "0 auto",
          display: "flex", gap: "4px", overflowX: "auto",
          padding: "12px 0",
        }}>
          {SECTIONS.map(s => (
            <button key={s} onClick={() => setActiveSection(s)} style={{
              background: activeSection === s ? "rgba(0,255,247,0.1)" : "transparent",
              border: activeSection === s ? "1px solid #00fff733" : "1px solid transparent",
              color: activeSection === s ? "#00fff7" : "rgba(255,255,255,0.45)",
              padding: "8px 16px", borderRadius: "8px", cursor: "pointer",
              fontFamily: "'Space Mono', monospace", fontSize: "0.72rem",
              letterSpacing: "1.5px", textTransform: "uppercase",
              transition: "all 0.3s ease", whiteSpace: "nowrap", flexShrink: 0,
              fontWeight: activeSection === s ? 700 : 400,
            }}
              onMouseEnter={e => { if (activeSection !== s) e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
              onMouseLeave={e => { if (activeSection !== s) e.currentTarget.style.color = "rgba(255,255,255,0.45)"; }}
            >{sectionLabels[s]}</button>
          ))}
        </div>
      </nav>

      <main style={{ maxWidth: "900px", margin: "0 auto", padding: "48px 24px 80px", position: "relative", zIndex: 10 }}>

        {/* HERO - WTF Section */}
        {activeSection === "wtf" && (
          <div style={{ animation: "fadeSlideUp 0.5s ease-out" }}>
            <div style={{ marginBottom: "48px", textAlign: "center" }}>
              <div style={{ fontSize: "3.5rem", marginBottom: "16px" }}>🎧</div>
              <h1 style={{
                fontSize: "clamp(2.2rem, 5vw, 3.2rem)", fontWeight: 800, lineHeight: 1.1,
                marginBottom: "20px", letterSpacing: "-1px",
              }}>
                <GlitchText>
                  <span style={{
                    background: "linear-gradient(135deg, #00fff7, #ff00de, #00ff88)",
                    backgroundSize: "200% 200%",
                    animation: "gradientShift 4s ease infinite",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                  }}>Vibe Coding</span>
                </GlitchText>
                <br />
                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.55em", fontWeight: 400 }}>
                  for Product Development
                </span>
              </h1>
              {heroReady && (
                <div style={{
                  fontFamily: "'Space Mono', monospace", fontSize: "0.85rem",
                  color: "rgba(255,255,255,0.5)", maxWidth: "520px", margin: "0 auto",
                  lineHeight: 1.8,
                }}>
                  <TypeWriter text='> "You just see things, say things, run things, and copy-paste things, and it mostly works." — Andrej Karpathy' speed={25} />
                </div>
              )}
            </div>

            <Card glow="#00fff7" delay={0.2}>
              <h2 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "16px", color: "#00fff7" }}>The TL;DR</h2>
              <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.85, fontSize: "1rem", marginBottom: "16px" }}>
                Vibe coding is writing software by describing what you want to an AI — in plain language — and letting it generate the code.
                You don't read every line. You don't debug traditionally. You just <em style={{ color: "#00fff7" }}>vibe</em> with it.
              </p>
              <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.85, fontSize: "1rem" }}>
                Think of it as pair programming where your partner does 95% of the typing and you do 95% of the thinking. 
                It's product development at the speed of thought — if you accept the tradeoffs.
              </p>
            </Card>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginTop: "20px" }}>
              {[
                { emoji: "🛠️", label: "Tools", items: "Cursor, Windsurf, Claude Code, Copilot, Bolt, Replit Agent, v0" },
                { emoji: "🎵", label: "The Vibe", items: "Lo-fi beats → prompt → ship → repeat. Accept imperfection. Embrace velocity." },
              ].map((c, i) => (
                <Card key={i} glow={i === 0 ? "#ff00de" : "#00ff88"} delay={0.3 + i * 0.1}>
                  <div style={{ fontSize: "1.8rem", marginBottom: "10px" }}>{c.emoji}</div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: "2px", color: "rgba(255,255,255,0.4)", marginBottom: "8px", textTransform: "uppercase" }}>{c.label}</div>
                  <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", lineHeight: 1.7 }}>{c.items}</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* WHEN TO USE */}
        {activeSection === "when" && (
          <div style={{ animation: "fadeSlideUp 0.5s ease-out" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "8px" }}>When to Vibe Code</h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", marginBottom: "32px", letterSpacing: "1px" }}>
              HOVER EACH ROW FOR THE REASONING
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {whenToUse.map((item, i) => (
                <div key={i}
                  onMouseEnter={() => setHoveredWhen(i)}
                  onMouseLeave={() => setHoveredWhen(null)}
                  style={{
                    background: hoveredWhen === i ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.02)",
                    border: `1px solid ${hoveredWhen === i ? vibeColors[item.vibe] + "44" : "rgba(255,255,255,0.05)"}`,
                    borderRadius: "12px", padding: "18px 22px",
                    display: "grid", gridTemplateColumns: "1fr auto",
                    alignItems: "center", gap: "16px",
                    transition: "all 0.3s ease", cursor: "default",
                    animation: `fadeSlideUp 0.5s ease-out ${i * 0.06}s both`,
                  }}>
                  <div>
                    <div style={{ fontSize: "1rem", fontWeight: 600, marginBottom: hoveredWhen === i ? "8px" : "0", transition: "margin 0.3s ease" }}>
                      {item.scenario}
                    </div>
                    {hoveredWhen === i && (
                      <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.85rem", lineHeight: 1.6, animation: "fadeSlideUp 0.3s ease-out" }}>
                        {item.reason}
                      </div>
                    )}
                  </div>
                  <div style={{
                    background: vibeColors[item.vibe] + "18",
                    color: vibeColors[item.vibe],
                    padding: "6px 14px", borderRadius: "20px",
                    fontFamily: "'Space Mono', monospace", fontSize: "0.7rem",
                    fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase",
                    border: `1px solid ${vibeColors[item.vibe]}33`,
                    whiteSpace: "nowrap",
                  }}>{item.vibe === "max" ? "🔥 MAX" : item.vibe === "none" ? "🚫 NONE" : item.vibe.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROS */}
        {activeSection === "pros" && (
          <div style={{ animation: "fadeSlideUp 0.5s ease-out" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "8px" }}>
              The <span style={{ color: "#00ff88" }}>Good</span> Stuff
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", marginBottom: "32px", letterSpacing: "1px" }}>
              CLICK CARDS TO FLIP
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "14px" }}>
              {prosData.map((p, i) => {
                const isFlipped = revealedCards[`pros-${i}`];
                return (
                  <Card key={i} glow="#00ff88" delay={i * 0.08} interactive onClick={() => toggleCard("pros", i)}>
                    {!isFlipped ? (
                      <>
                        <div style={{ fontSize: "2rem", marginBottom: "12px" }}>{p.icon}</div>
                        <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "#00ff88" }}>{p.title}</div>
                        <div style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", marginTop: "12px" }}>TAP TO REVEAL →</div>
                      </>
                    ) : (
                      <>
                        <div style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "10px", color: "#00ff88" }}>{p.icon} {p.title}</div>
                        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", lineHeight: 1.7 }}>{p.desc}</p>
                      </>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* CONS */}
        {activeSection === "cons" && (
          <div style={{ animation: "fadeSlideUp 0.5s ease-out" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "8px" }}>
              The <span style={{ color: "#ff0044" }}>Real</span> Talk
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", marginBottom: "32px", letterSpacing: "1px" }}>
              CLICK CARDS TO FLIP
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "14px" }}>
              {consData.map((c, i) => {
                const isFlipped = revealedCards[`cons-${i}`];
                return (
                  <Card key={i} glow="#ff0044" delay={i * 0.08} interactive onClick={() => toggleCard("cons", i)}>
                    {!isFlipped ? (
                      <>
                        <div style={{ fontSize: "2rem", marginBottom: "12px" }}>{c.icon}</div>
                        <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "#ff0044" }}>{c.title}</div>
                        <div style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", marginTop: "12px" }}>TAP TO REVEAL →</div>
                      </>
                    ) : (
                      <>
                        <div style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "10px", color: "#ff0044" }}>{c.icon} {c.title}</div>
                        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", lineHeight: 1.7 }}>{c.desc}</p>
                      </>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* SURVIVAL GUIDE */}
        {activeSection === "survival" && (
          <div style={{ animation: "fadeSlideUp 0.5s ease-out" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "8px" }}>
              Survival Guide <span style={{ fontSize: "1.5rem" }}>🧰</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", marginBottom: "32px", letterSpacing: "1px" }}>
              HOW TO VIBE CODE WITHOUT GETTING WRECKED
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {survivalTips.map((t, i) => (
                <div key={i}
                  onClick={() => setExpandedTip(expandedTip === i ? null : i)}
                  style={{
                    background: expandedTip === i ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.02)",
                    border: `1px solid ${expandedTip === i ? "#ffaa0044" : "rgba(255,255,255,0.06)"}`,
                    borderRadius: "12px", padding: "20px 24px", cursor: "pointer",
                    transition: "all 0.3s ease",
                    animation: `fadeSlideUp 0.5s ease-out ${i * 0.08}s both`,
                  }}
                  onMouseEnter={e => { if (expandedTip !== i) e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; }}
                  onMouseLeave={e => { if (expandedTip !== i) e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <span style={{
                        fontFamily: "'Space Mono', monospace", fontSize: "0.75rem",
                        color: "#ffaa00", fontWeight: 700, minWidth: "24px"
                      }}>{String(i + 1).padStart(2, "0")}</span>
                      <span style={{ fontSize: "1rem", fontWeight: 600, color: expandedTip === i ? "#ffaa00" : "#fff" }}>{t.tip}</span>
                    </div>
                    <span style={{
                      color: "rgba(255,255,255,0.3)", fontSize: "1.2rem",
                      transform: expandedTip === i ? "rotate(45deg)" : "rotate(0deg)",
                      transition: "transform 0.3s ease"
                    }}>+</span>
                  </div>
                  {expandedTip === i && (
                    <p style={{
                      color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", lineHeight: 1.7,
                      marginTop: "14px", marginLeft: "38px",
                      animation: "fadeSlideUp 0.3s ease-out"
                    }}>{t.detail}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIBE-O-METER */}
        {activeSection === "vibeometer" && (
          <div style={{ animation: "fadeSlideUp 0.5s ease-out" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "8px" }}>
              Vibe-O-Meter <span style={{ fontSize: "1.5rem" }}>📊</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", marginBottom: "32px", letterSpacing: "1px" }}>
              SHOULD YOUR PROJECT BE VIBE CODED?
            </p>
            <Card glow="#ff00de" delay={0.1}>
              <VibeOMeter />
            </Card>
          </div>
        )}
      </main>

      {/* Footer */}
      <div style={{
        textAlign: "center", padding: "32px",
        color: "rgba(255,255,255,0.2)",
        fontFamily: "'Space Mono', monospace", fontSize: "0.7rem",
        letterSpacing: "2px", borderTop: "1px solid rgba(255,255,255,0.04)"
      }}>
        VIBE CODED WITH VIBES ✨ THIS ENTIRE PAGE WAS VIBE CODED
      </div>
    </div>
  );
}
