import { portraitImg } from "../images";
import campaignLogo from "../../imports/IMG-20260618-WA0005-1.jpg";

export function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        background: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Background grid */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.03 }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#008751" strokeWidth="0.6"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "50%", background: "radial-gradient(ellipse at 80% 50%, rgba(0,135,81,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "120px 2rem 80px", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
        {/* Left */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
            <div style={{ width: 3, height: 32, background: "#DC143C" }} />
            <span style={{ color: "#008751", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase" }}>
              PDP · Egor/Ikpoba-Okha Federal Constituency
            </span>
          </div>

          <h1 style={{ color: "#008751", fontWeight: 800, lineHeight: 1.1, marginBottom: 24 }}>
            <span style={{ display: "block", fontSize: "clamp(36px, 5vw, 64px)" }}>Building a</span>
            <span style={{ display: "block", fontSize: "clamp(36px, 5vw, 64px)", color: "#DC143C" }}>Digital Future</span>
            <span style={{ display: "block", fontSize: "clamp(36px, 5vw, 64px)" }}>for Edo</span>
          </h1>

          <p style={{ color: "#333333", fontSize: "clamp(15px, 1.8vw, 18px)", lineHeight: 1.7, marginBottom: 40, maxWidth: 520 }}>
            Engineer. Innovator. Public Servant. Championing technology, economic growth, and opportunities for every citizen of Edo State.
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button onClick={() => handleScroll("#about")}
              style={{ background: "#008751", color: "#ffffff", border: "none", borderRadius: 4, padding: "16px 36px", fontWeight: 700, fontSize: 15, cursor: "pointer", letterSpacing: "0.04em", fontFamily: "'Inter', sans-serif", transition: "transform 0.2s, background 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#006B3F"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#008751"; e.currentTarget.style.transform = "translateY(0)"; }}>
              ABOUT OGBEIDE
            </button>
            <button onClick={() => handleScroll("#vision")}
              style={{ background: "#DC143C", color: "#ffffff", border: "2px solid #DC143C", borderRadius: 4, padding: "16px 36px", fontWeight: 700, fontSize: 15, cursor: "pointer", letterSpacing: "0.04em", fontFamily: "'Inter', sans-serif", transition: "border-color 0.2s, background 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#B71C1C"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#DC143C"; }}>
              VISION FOR EDO
            </button>
            <button onClick={() => handleScroll("#volunteer")}
              style={{ background: "rgba(0,135,81,0.1)", color: "#008751", border: "2px solid #008751", borderRadius: 4, padding: "16px 36px", fontWeight: 700, fontSize: 15, cursor: "pointer", letterSpacing: "0.04em", fontFamily: "'Inter', sans-serif", transition: "background 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,135,81,0.2)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(0,135,81,0.1)")}>
              JOIN THE MOVEMENT
            </button>
          </div>

          <div className="hero-stats" style={{ display: "flex", gap: 48, marginTop: 56, paddingTop: 40, borderTop: "1px solid rgba(0,135,81,0.2)", flexWrap: "wrap" }}>
            {[{ num: "10+", label: "Years Public Service" }, { num: "EDO", label: "State Commissioner" }, { num: "PDP", label: "House of Reps Candidate" }].map((s) => (
              <div key={s.label}>
                <div style={{ color: "#DC143C", fontWeight: 800, fontSize: 28 }}>{s.num}</div>
                <div style={{ color: "#008751", fontSize: 12, fontWeight: 500, letterSpacing: "0.06em", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Logo Image */}
        <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
          <div style={{ position: "absolute", top: -16, right: -16, bottom: 16, left: 16, border: "2px solid #DC143C", borderRadius: 12, opacity: 0.35 }} />
          <div style={{ position: "relative", borderRadius: 10, overflow: "hidden", width: "100%", maxWidth: 440, background: "#FFFFFF", padding: 40, boxShadow: "0 32px 80px rgba(0,135,81,0.15)", border: "1px solid #f0f0f0" }}>
            <img src={campaignLogo} alt="Hon. Engr. Ogbeide Ifaluyi-Isibor Campaign Logo" style={{ width: "100%", height: "auto", objectFit: "contain", display: "block" }} />
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => handleScroll("#about")}>
        <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, transparent, #DC143C)" }} />
        <span style={{ color: "#DC143C", fontSize: 11, letterSpacing: "0.14em" }}>SCROLL</span>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #home > div > div { grid-template-columns: 1fr !important; }
          #home > div > div > div:last-child { display: none !important; }
        }
        @media (max-width: 480px) {
          .hero-stats { gap: 24px !important; }
        }
      `}</style>
    </section>
  );
}