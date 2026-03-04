import { useState, useEffect } from "react";

const SECTIONS = ["wtf", "when", "pros", "cons", "survival", "vibeometer"];

const sectionLabels = {
  wtf: "WTF IS IT",
  when: "WHEN TO USE",
  pros: "THE GOOD",
  cons: "THE BAD",
  survival: "SURVIVAL",
  vibeometer: "VIBE-O-METER",
};

const prosData = [
  { num: "01", title: "10x Speed", desc: "Go from idea to deployed prototype in hours, not weeks. Perfect for validating concepts before committing engineering time." },
  { num: "02", title: "Lower Barrier", desc: "Non-engineers can build functional tools. Designers ship their own prototypes. PMs build internal dashboards." },
  { num: "03", title: "Rapid Iteration", desc: "Throw it away and regenerate. No sunk cost fallacy when the code costs you 5 minutes of prompting." },
  { num: "04", title: "Creative Flow", desc: "Stay in the product thinking zone. No context-switching between \"what to build\" and \"how to build it.\"" },
  { num: "05", title: "Capital Efficient", desc: "Solo builders and small teams can punch way above their weight. Ship MVPs that look like they took a team of 10." },
  { num: "06", title: "Explore Faster", desc: "Try 5 different approaches in the time it'd take to architect one. Let the AI generate options, you pick winners." },
];

const consData = [
  { num: "01", title: "Hidden Bugs", desc: "AI code looks right, passes the vibe check, then silently corrupts data at 3am. You didn't write it, so you don't know where to look." },
  { num: "02", title: "Tech Debt Factory", desc: "Every vibe-coded module is a future refactoring nightmare. The AI optimizes for \"works now,\" not \"works at scale.\"" },
  { num: "03", title: "Illusion of Understanding", desc: "You shipped it but can't explain it. When it breaks (it will), you're reverse-engineering your own product." },
  { num: "04", title: "Security Blind Spots", desc: "AI doesn't think adversarially. SQL injection, auth bypasses, exposed secrets — the classics are all alive and well in vibe code." },
  { num: "05", title: "Doesn't Scale", desc: "What worked for 10 users explodes at 10k. Vibe coding skips caching, pagination, rate limiting — the boring parts that make things work." },
  { num: "06", title: "Collaboration Hell", desc: "No one else can read, review, or extend it. Onboarding a new developer means starting over. Institutional knowledge = zero." },
];

const whenToUse = [
  { scenario: "Internal tools & dashboards", vibe: "MAX", reason: "Low stakes, small audience, can fix in real-time" },
  { scenario: "Hackathon / demo day", vibe: "MAX", reason: "It literally just needs to work once on stage" },
  { scenario: "Prototyping & validation", vibe: "HIGH", reason: "Throw-away code that proves a concept fast" },
  { scenario: "Personal projects & side quests", vibe: "MAX", reason: "Your code, your rules, no one gets hurt" },
  { scenario: "Landing pages & marketing", vibe: "MED", reason: "Looks matter more than architecture here" },
  { scenario: "Client-facing production app", vibe: "LOW", reason: "Users expect reliability. Bugs cost trust." },
  { scenario: "Payment / financial systems", vibe: "NONE", reason: "One bug = real money lost. No vibes allowed." },
  { scenario: "Healthcare / safety-critical", vibe: "NONE", reason: "Please, for the love of everything, no." },
];

const survivalTips = [
  { tip: "Treat AI output as a junior dev's first PR", detail: "Review it. Question it. Don't just ship it because it compiles." },
  { tip: "Vibe code the prototype, engineer the product", detail: "Use vibe coding to explore and validate, then rewrite the parts that matter." },
  { tip: "Keep modules small and isolated", detail: "If each piece is < 200 lines, you can regenerate any module without cascading chaos." },
  { tip: "Write the tests yourself", detail: "The one thing you should never vibe code. Tests are your safety net — weave them by hand." },
  { tip: "Version control religiously", detail: "Commit after every working state. When (not if) something breaks, you need a known-good checkpoint." },
  { tip: "Know your escape velocity", detail: "Set a threshold: if you've prompted the AI 5 times for the same bug, stop and read the code." },
];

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
    if (pct > 80) return { label: "SHIP IT.", desc: "Maximum vibe territory. Fire up Cursor, crank the lo-fi, let the AI cook. You were made for this moment." };
    if (pct > 60) return { label: "GOOD VIBES.", desc: "Solid candidate. Use AI to scaffold fast, but glance at what it writes. You know, just in case." };
    if (pct > 40) return { label: "PROCEED\nWITH CAUTION.", desc: "Vibe code the prototype, refactor before anyone depends on it. Treat AI output as a first draft." };
    if (pct > 20) return { label: "LOW VIBES.", desc: "Use AI as a copilot, not the pilot. Review every line. Write tests. Be an adult about it." };
    return { label: "NO\nVIBES.", desc: "Step away from the vibe. This needs architecture, code review, testing, and probably a team." };
  };

  if (showResult) {
    const v = getVerdict();
    return (
      <div style={{ paddingTop: "8px" }}>
        <div style={{ marginBottom: "32px" }}>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "4px", opacity: 0.35, marginBottom: "20px" }}>
            YOUR SCORE
          </div>
          <div style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(6rem, 22vw, 14rem)",
            lineHeight: 0.85,
            letterSpacing: "-4px",
          }}>
            {pct}<span style={{ fontSize: "0.35em", letterSpacing: 0 }}>%</span>
          </div>
        </div>

        <div style={{ height: "3px", background: "#e8e4de", marginBottom: "32px", position: "relative" }}>
          <div style={{
            position: "absolute", left: 0, top: 0, height: "100%",
            width: `${pct}%`, background: "#000",
            transition: "width 1.4s cubic-bezier(0.16, 1, 0.3, 1)",
          }} />
        </div>

        <div style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(2rem, 7vw, 4.5rem)",
          lineHeight: 0.95,
          letterSpacing: "-1px",
          marginBottom: "28px",
          whiteSpace: "pre-line",
        }}>
          {v.label}
        </div>

        <p style={{
          fontFamily: "'EB Garamond', serif",
          fontSize: "1.15rem",
          lineHeight: 1.8,
          color: "#444",
          fontStyle: "italic",
          maxWidth: "500px",
          marginBottom: "40px",
        }}>
          {v.desc}
        </p>

        <button onClick={reset} style={{
          background: "#000", color: "#fff", border: "none",
          padding: "16px 40px",
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.7rem", letterSpacing: "3px", cursor: "pointer",
          textTransform: "uppercase",
          transition: "opacity 0.2s",
        }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.75"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          RETAKE
        </button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", gap: "3px", marginBottom: "48px" }}>
        {questions.map((_, i) => (
          <div key={i} style={{
            flex: 1, height: "2px",
            background: i < current ? "#000" : i === current ? "#888" : "#ddd9d3",
            transition: "background 0.3s ease",
          }} />
        ))}
      </div>

      <div style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: "0.65rem", letterSpacing: "4px",
        opacity: 0.35, marginBottom: "20px",
      }}>
        {String(current + 1).padStart(2, "0")} / {questions.length}
      </div>

      <h3 style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: "clamp(2rem, 6vw, 3.8rem)",
        letterSpacing: "-0.5px",
        lineHeight: 0.95,
        marginBottom: "48px",
      }}>
        {questions[current].q}
      </h3>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px" }}>
        {questions[current].a.map((a, i) => (
          <button key={`${current}-${i}`} onClick={() => handleAnswer(i)} style={{
            background: "#fff",
            border: "1px solid #000",
            color: "#000",
            padding: "24px 20px",
            cursor: "pointer",
            fontFamily: "'EB Garamond', serif",
            fontSize: "1.05rem",
            textAlign: "left",
            transition: "background 0.15s ease, color 0.15s ease",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "#000"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#000"; }}
          >
            <span style={{
              display: "block",
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.6rem",
              letterSpacing: "3px",
              opacity: 0.35,
              marginBottom: "8px",
            }}>
              {String.fromCharCode(65 + i)}
            </span>
            {a}
          </button>
        ))}
      </div>
    </div>
  );
};

export default function VibeCodingV2() {
  const [activeSection, setActiveSection] = useState("wtf");
  const [revealedCards, setRevealedCards] = useState({});
  const [expandedTip, setExpandedTip] = useState(null);
  const [hoveredWhen, setHoveredWhen] = useState(null);
  const [hoveredNav, setHoveredNav] = useState(null);

  const toggleCard = (section, idx) => {
    const key = `${section}-${idx}`;
    setRevealedCards(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fff", color: "#000", fontFamily: "'EB Garamond', serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=EB+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=DM+Mono:wght@300;400;500&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }

        @keyframes section-in {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes grain-shift {
          0%  { transform: translate(0,0) }
          20% { transform: translate(-2%,-3%) }
          40% { transform: translate(3%, 2%) }
          60% { transform: translate(-1%, 4%) }
          80% { transform: translate(4%,-2%) }
          100%{ transform: translate(0,0) }
        }

        .sec { animation: section-in 0.45s cubic-bezier(0.16,1,0.3,1) both; }

        .grain-wrap {
          position: fixed; inset: -50%; width: 200%; height: 200%;
          z-index: 9999; pointer-events: none;
          opacity: 0.04;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23g)'/%3E%3C/svg%3E");
          animation: grain-shift 0.4s steps(1) infinite;
        }

        *::-webkit-scrollbar { width: 3px; }
        *::-webkit-scrollbar-thumb { background: #000; }
        *::-webkit-scrollbar-track { background: transparent; }
      `}</style>

      <div className="grain-wrap" />

      {/* ── NAV ── */}
      <header style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "#fff",
        borderBottom: "2px solid #000",
      }}>
        <div style={{
          maxWidth: "1120px", margin: "0 auto",
          display: "flex", alignItems: "stretch",
        }}>
          <div style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "1.25rem", letterSpacing: "4px",
            padding: "0 32px",
            display: "flex", alignItems: "center",
            borderRight: "1px solid #e0e0e0",
            whiteSpace: "nowrap", flexShrink: 0,
          }}>
            VIBE CODING
          </div>
          <nav style={{ display: "flex", overflowX: "auto", flexShrink: 1 }}>
            {SECTIONS.map(s => (
              <button key={s} onClick={() => { setActiveSection(s); setRevealedCards({}); setExpandedTip(null); }}
                onMouseEnter={() => setHoveredNav(s)}
                onMouseLeave={() => setHoveredNav(null)}
                style={{
                  background: activeSection === s ? "#000" : hoveredNav === s ? "#f5f5f5" : "transparent",
                  color: activeSection === s ? "#fff" : "#000",
                  border: "none",
                  borderRight: "1px solid #e8e8e8",
                  padding: "18px 22px",
                  cursor: "pointer",
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.6rem", letterSpacing: "2.5px",
                  textTransform: "uppercase",
                  transition: "background 0.18s ease, color 0.18s ease",
                  whiteSpace: "nowrap", flexShrink: 0,
                }}>
                {sectionLabels[s]}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: "1120px", margin: "0 auto", padding: "0 32px 96px" }}>

        {/* ── WTF ── */}
        {activeSection === "wtf" && (
          <div className="sec">
            {/* Hero headline */}
            <div style={{
              borderBottom: "1px solid #e8e8e8",
              paddingTop: "72px", paddingBottom: "56px",
              marginBottom: "0",
              display: "grid",
              gridTemplateColumns: "1fr 260px",
              gap: "48px", alignItems: "end",
            }}>
              <div>
                <div style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.65rem", letterSpacing: "5px",
                  opacity: 0.3, marginBottom: "20px", textTransform: "uppercase",
                }}>
                  A Field Guide — 2025
                </div>
                <h1 style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(5rem, 18vw, 13rem)",
                  lineHeight: 0.85,
                  letterSpacing: "-3px",
                }}>
                  VIBE<br />CODING
                </h1>
              </div>
              <div style={{
                borderLeft: "1px solid #e0e0e0",
                paddingLeft: "28px",
                paddingBottom: "8px",
              }}>
                <div style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.55rem", letterSpacing: "3px",
                  opacity: 0.3, marginBottom: "12px",
                }}>
                  KARPATHY, 2025
                </div>
                <p style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "0.95rem",
                  lineHeight: 1.9,
                  fontStyle: "italic",
                  color: "#444",
                }}>
                  "You just see things, say things, run things, and copy-paste things, and it mostly works."
                </p>
              </div>
            </div>

            {/* Two columns */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: "1px solid #e8e8e8" }}>
              <div style={{
                padding: "48px 40px 48px 0",
                borderRight: "1px solid #e8e8e8",
              }}>
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "6rem", color: "#f0ede8",
                  lineHeight: 1, marginBottom: "16px",
                }}>01</div>
                <h2 style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "2rem", letterSpacing: "1px",
                  marginBottom: "18px",
                }}>The TL;DR</h2>
                <p style={{ lineHeight: 1.85, fontSize: "1.05rem", color: "#2a2a2a" }}>
                  Vibe coding is writing software by describing what you want to an AI — in plain language — and letting it generate the code.
                  You don't read every line. You don't debug traditionally. You just <em>vibe</em> with it.
                </p>
              </div>

              <div style={{ padding: "48px 0 48px 40px" }}>
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "6rem", color: "#f0ede8",
                  lineHeight: 1, marginBottom: "16px",
                }}>02</div>
                <h2 style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "2rem", letterSpacing: "1px",
                  marginBottom: "18px",
                }}>The Vibe</h2>
                <p style={{ lineHeight: 1.85, fontSize: "1.05rem", color: "#2a2a2a", marginBottom: "24px" }}>
                  Think of it as pair programming where your partner does 95% of the typing and you do 95% of the thinking.
                  Product development at the speed of thought — if you accept the tradeoffs.
                </p>
                <div style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.65rem", letterSpacing: "1.5px",
                  color: "#999", lineHeight: 2.2,
                }}>
                  CURSOR · WINDSURF · CLAUDE CODE<br />
                  COPILOT · BOLT · REPLIT · V0
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── WHEN ── */}
        {activeSection === "when" && (
          <div className="sec">
            <div style={{ paddingTop: "72px", paddingBottom: "40px", borderBottom: "2px solid #000", marginBottom: "0" }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "5px", opacity: 0.3, marginBottom: "16px" }}>
                SECTION 02
              </div>
              <h2 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(3.5rem, 10vw, 7.5rem)",
                letterSpacing: "-2px", lineHeight: 0.88,
              }}>
                WHEN TO<br />VIBE CODE
              </h2>
            </div>

            {whenToUse.map((item, i) => (
              <div key={i}
                onMouseEnter={() => setHoveredWhen(i)}
                onMouseLeave={() => setHoveredWhen(null)}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  alignItems: "center",
                  padding: "24px 0",
                  borderBottom: "1px solid #e8e8e8",
                  gap: "24px",
                  background: hoveredWhen === i ? "#000" : "transparent",
                  margin: "0 -32px",
                  padding: "24px 32px",
                  transition: "background 0.2s ease",
                  cursor: "default",
                }}>
                <div>
                  <div style={{
                    fontFamily: "'EB Garamond', serif",
                    fontSize: "1.1rem",
                    color: hoveredWhen === i ? "#fff" : "#000",
                    transition: "color 0.2s ease",
                    marginBottom: hoveredWhen === i ? "6px" : 0,
                  }}>
                    {item.scenario}
                  </div>
                  {hoveredWhen === i && (
                    <div style={{
                      fontFamily: "'EB Garamond', serif",
                      fontSize: "0.9rem",
                      fontStyle: "italic",
                      color: "rgba(255,255,255,0.55)",
                    }}>
                      {item.reason}
                    </div>
                  )}
                </div>
                <div style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.6rem", letterSpacing: "3px",
                  border: `1px solid ${hoveredWhen === i ? "rgba(255,255,255,0.3)" : "#000"}`,
                  color: hoveredWhen === i ? "#fff" : "#000",
                  padding: "6px 14px",
                  transition: "all 0.2s ease",
                  whiteSpace: "nowrap",
                }}>
                  {item.vibe}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── PROS ── */}
        {activeSection === "pros" && (
          <div className="sec">
            <div style={{ paddingTop: "72px", paddingBottom: "40px", borderBottom: "2px solid #000" }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "5px", opacity: 0.3, marginBottom: "16px" }}>
                SECTION 03
              </div>
              <h2 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(3.5rem, 10vw, 7.5rem)",
                letterSpacing: "-2px", lineHeight: 0.88,
              }}>
                THE GOOD<br />STUFF
              </h2>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              borderLeft: "1px solid #e8e8e8",
            }}>
              {prosData.map((p, i) => {
                const flipped = revealedCards[`pros-${i}`];
                return (
                  <div key={i} onClick={() => toggleCard("pros", i)}
                    style={{
                      padding: "36px 32px",
                      borderRight: "1px solid #e8e8e8",
                      borderBottom: i < 3 ? "1px solid #e8e8e8" : "none",
                      minHeight: "220px",
                      cursor: "pointer",
                      background: flipped ? "#000" : "transparent",
                      transition: "background 0.25s ease",
                    }}
                    onMouseEnter={e => { if (!flipped) e.currentTarget.style.background = "#f8f6f3"; }}
                    onMouseLeave={e => { if (!flipped) e.currentTarget.style.background = "transparent"; }}
                  >
                    <div style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: "3.5rem",
                      color: flipped ? "rgba(255,255,255,0.08)" : "#ece8e2",
                      lineHeight: 1, marginBottom: "12px",
                    }}>
                      {p.num}
                    </div>
                    {!flipped ? (
                      <>
                        <h3 style={{
                          fontFamily: "'Bebas Neue', sans-serif",
                          fontSize: "1.7rem", letterSpacing: "0.5px",
                          marginBottom: "12px",
                        }}>
                          {p.title}
                        </h3>
                        <div style={{
                          fontFamily: "'DM Mono', monospace",
                          fontSize: "0.55rem", letterSpacing: "2px",
                          opacity: 0.3, marginTop: "20px",
                        }}>
                          TAP TO READ →
                        </div>
                      </>
                    ) : (
                      <p style={{
                        fontFamily: "'EB Garamond', serif",
                        fontSize: "0.95rem", lineHeight: 1.8,
                        color: "rgba(255,255,255,0.8)",
                        fontStyle: "italic",
                      }}>
                        {p.desc}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── CONS ── */}
        {activeSection === "cons" && (
          <div className="sec">
            <div style={{ paddingTop: "72px", paddingBottom: "40px", borderBottom: "2px solid #000" }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "5px", opacity: 0.3, marginBottom: "16px" }}>
                SECTION 04
              </div>
              <h2 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(3.5rem, 10vw, 7.5rem)",
                letterSpacing: "-2px", lineHeight: 0.88,
              }}>
                REALITY<br />CHECK
              </h2>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              borderLeft: "1px solid #e8e8e8",
            }}>
              {consData.map((c, i) => {
                const flipped = revealedCards[`cons-${i}`];
                return (
                  <div key={i} onClick={() => toggleCard("cons", i)}
                    style={{
                      padding: "36px 32px",
                      borderRight: "1px solid #e8e8e8",
                      borderBottom: i < 3 ? "1px solid #e8e8e8" : "none",
                      minHeight: "220px",
                      cursor: "pointer",
                      background: flipped ? "#111" : "transparent",
                      transition: "background 0.25s ease",
                    }}
                    onMouseEnter={e => { if (!flipped) e.currentTarget.style.background = "#f8f6f3"; }}
                    onMouseLeave={e => { if (!flipped) e.currentTarget.style.background = "transparent"; }}
                  >
                    <div style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: "3.5rem",
                      color: flipped ? "rgba(255,255,255,0.07)" : "#ece8e2",
                      lineHeight: 1, marginBottom: "12px",
                    }}>
                      {c.num}
                    </div>
                    {!flipped ? (
                      <>
                        <h3 style={{
                          fontFamily: "'Bebas Neue', sans-serif",
                          fontSize: "1.7rem", letterSpacing: "0.5px",
                          marginBottom: "12px",
                        }}>
                          {c.title}
                        </h3>
                        <div style={{
                          fontFamily: "'DM Mono', monospace",
                          fontSize: "0.55rem", letterSpacing: "2px",
                          opacity: 0.3, marginTop: "20px",
                        }}>
                          TAP TO READ →
                        </div>
                      </>
                    ) : (
                      <p style={{
                        fontFamily: "'EB Garamond', serif",
                        fontSize: "0.95rem", lineHeight: 1.8,
                        color: "rgba(255,255,255,0.78)",
                        fontStyle: "italic",
                      }}>
                        {c.desc}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── SURVIVAL ── */}
        {activeSection === "survival" && (
          <div className="sec">
            <div style={{ paddingTop: "72px", paddingBottom: "40px", borderBottom: "2px solid #000", marginBottom: "0" }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "5px", opacity: 0.3, marginBottom: "16px" }}>
                SECTION 05
              </div>
              <h2 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(3.5rem, 10vw, 7.5rem)",
                letterSpacing: "-2px", lineHeight: 0.88,
              }}>
                SURVIVAL<br />GUIDE
              </h2>
            </div>

            {survivalTips.map((t, i) => (
              <div key={i}
                onClick={() => setExpandedTip(expandedTip === i ? null : i)}
                style={{
                  borderBottom: "1px solid #e8e8e8",
                  padding: "32px 0",
                  cursor: "pointer",
                }}
              >
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "96px 1fr 32px",
                  alignItems: "center",
                  gap: "20px",
                }}>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "4rem",
                    color: expandedTip === i ? "#000" : "#dedbd6",
                    lineHeight: 1,
                    transition: "color 0.25s ease",
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "clamp(1.2rem, 2.8vw, 1.8rem)",
                    letterSpacing: "0.3px",
                    lineHeight: 1.1,
                  }}>
                    {t.tip}
                  </div>
                  <div style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: "1.4rem",
                    opacity: 0.3,
                    transform: expandedTip === i ? "rotate(45deg)" : "rotate(0deg)",
                    transition: "transform 0.3s ease",
                    textAlign: "right",
                  }}>+</div>
                </div>
                {expandedTip === i && (
                  <div style={{
                    paddingLeft: "116px",
                    paddingTop: "16px",
                    fontFamily: "'EB Garamond', serif",
                    fontSize: "1.05rem",
                    lineHeight: 1.85,
                    fontStyle: "italic",
                    color: "#555",
                    animation: "section-in 0.3s ease both",
                  }}>
                    {t.detail}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── VIBE-O-METER ── */}
        {activeSection === "vibeometer" && (
          <div className="sec">
            <div style={{ paddingTop: "72px", paddingBottom: "40px", borderBottom: "2px solid #000", marginBottom: "48px" }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "5px", opacity: 0.3, marginBottom: "16px" }}>
                SECTION 06
              </div>
              <h2 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(3.5rem, 10vw, 7.5rem)",
                letterSpacing: "-2px", lineHeight: 0.88,
              }}>
                SHOULD YOU<br />VIBE?
              </h2>
            </div>
            <VibeOMeter />
          </div>
        )}
      </main>

      {/* ── FOOTER ── */}
      <footer style={{
        borderTop: "2px solid #000",
        maxWidth: "1120px", margin: "0 auto",
        padding: "20px 32px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "1rem", letterSpacing: "4px",
        }}>
          VIBE CODING GUIDE
        </div>
        <div style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.55rem", letterSpacing: "3px",
          opacity: 0.3,
        }}>
          VIBE CODED WITH VIBES
        </div>
      </footer>
    </div>
  );
}
