import { Award, Zap, TrendingUp, Shield } from "lucide-react";

const achievements = [
  { icon: Zap, category: "Digital Transformation", title: "Edo Digital Economy Blueprint", desc: "As Commissioner, spearheaded Edo State's Digital Economy agenda — establishing the framework for broadband expansion, e-government services, and technology park development across the state.", metric: "State-wide", metricLabel: "Digital Infrastructure Reach" },
  { icon: Award, category: "Capacity Building", title: "Youth Tech Training Programs", desc: "Oversaw the launch of technology skills programs targeting Edo youth, equipping thousands with digital literacy, coding, and entrepreneurship capabilities for the modern economy.", metric: "Thousands", metricLabel: "Young Professionals Trained" },
  { icon: TrendingUp, category: "Economic Growth", title: "Investment Attraction & SME Support", desc: "Championed initiatives to attract technology investment into Edo State and supported small and medium enterprises through digital tools, training, and access to markets.", metric: "Multiple", metricLabel: "Investment Initiatives Delivered" },
  { icon: Shield, category: "Public Service Excellence", title: "Standards & Regulatory Leadership", desc: "Prior to his ministerial role, served at the Standards Organisation of Nigeria and NEPZA — bringing engineering rigour and regulatory expertise to critical national institutions.", metric: "10+", metricLabel: "Years of Public Service" },
];

export function Achievements() {
  return (
    <section id="achievements" style={{ background: "#f0f9f4", padding: "100px 0", fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 64, flexWrap: "wrap", gap: 24 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ width: 40, height: 2, background: "#008751" }} />
              <span style={{ color: "#008751", fontSize: 12, fontWeight: 700, letterSpacing: "0.18em" }}>TRACK RECORD</span>
            </div>
            <h2 style={{ color: "#008751", fontWeight: 800, lineHeight: 1.15, marginBottom: 16 }}>
              Proven Achievements in<br /><span style={{ color: "#DC143C" }}>Service & Innovation</span>
            </h2>
            <p style={{ color: "#333333", fontSize: 16, lineHeight: 1.75, maxWidth: 480 }}>
              A record of tangible outcomes — from national standards bodies to state-level digital transformation.
            </p>
          </div>
          <div style={{ background: "#008751", borderRadius: 10, padding: "24px 32px", textAlign: "center" }}>
            <div style={{ color: "#ffffff", fontWeight: 800, fontSize: 40, lineHeight: 1 }}>EDO</div>
            <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", marginTop: 8 }}>STATE COMMISSIONER</div>
            <div style={{ color: "#ffffff", fontSize: 11, marginTop: 4, opacity: 0.7 }}>Digital Economy, Science & Tech</div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
          {achievements.map((a, i) => {
            const Icon = a.icon;
            return (
              <div key={i}
                style={{ background: "#ffffff", borderRadius: 12, padding: "36px 32px", boxShadow: "0 4px 24px rgba(0,135,81,0.09)", border: "1px solid rgba(0,135,81,0.12)", transition: "transform 0.25s, box-shadow 0.25s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(0,135,81,0.18)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(0,135,81,0.09)"; }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                  <div style={{ width: 50, height: 50, borderRadius: 10, background: "#E8F5E9", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={24} color="#008751" />
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: "#DC143C", fontWeight: 800, fontSize: 22 }}>{a.metric}</div>
                    <div style={{ color: "#008751", fontSize: 11, fontWeight: 600, letterSpacing: "0.08em" }}>{a.metricLabel}</div>
                  </div>
                </div>
                <div style={{ color: "#008751", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", marginBottom: 10 }}>{a.category.toUpperCase()}</div>
                <h3 style={{ color: "#333333", fontWeight: 700, fontSize: 20, marginBottom: 14 }}>{a.title}</h3>
                <p style={{ color: "#666666", fontSize: 14, lineHeight: 1.7 }}>{a.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`@media (max-width: 900px) { #achievements > div > div:last-child { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}