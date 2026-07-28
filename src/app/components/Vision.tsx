import { Cpu, Users, Briefcase, BookOpen, Globe, Building } from "lucide-react";

const pillars = [
  { icon: Cpu, title: "Digital Economy", tag: "Innovation", desc: "Building broadband infrastructure, nurturing tech startups, and positioning Egor/Ikpoba-Okha as a hub for Nigeria's digital economy transformation.", color: "#008751" },
  { icon: Users, title: "Youth Empowerment", tag: "Next Generation", desc: "Equipping young Edo citizens with 21st-century skills through coding bootcamps, entrepreneurship programs, and mentorship partnerships.", color: "#DC143C" },
  { icon: Briefcase, title: "Job Creation", tag: "Economic Growth", desc: "Supporting SMEs, attracting foreign direct investment, and creating an enabling environment where Edo businesses can grow and thrive.", color: "#008751" },
  { icon: BookOpen, title: "Education & Innovation", tag: "Human Capital", desc: "Promoting STEM curricula, funding scholarship schemes, and building innovation centres that connect academic research to real economic outcomes.", color: "#DC143C" },
  { icon: Globe, title: "Smart Governance", tag: "Public Service", desc: "Deploying technology to streamline government services — e-governance platforms, digital identity systems, and transparent public procurement.", color: "#008751" },
  { icon: Building, title: "Infrastructure", tag: "Development", desc: "Championing road networks, power supply, and urban planning initiatives that underpin sustainable economic growth across the constituency.", color: "#DC143C" },
];

export function Vision() {
  return (
    <section id="vision" style={{ background: "#008751", padding: "100px 0", fontFamily: "'Inter', sans-serif", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.04 }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs><pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#FFFFFF" /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 40, height: 2, background: "#DC143C" }} />
            <span style={{ color: "#FFFFFF", fontSize: 12, fontWeight: 700, letterSpacing: "0.18em" }}>OUR AGENDA</span>
            <div style={{ width: 40, height: 2, background: "#DC143C" }} />
          </div>
          <h2 style={{ color: "#ffffff", fontWeight: 800, lineHeight: 1.15, marginBottom: 20 }}>
            Vision & Agenda for Egor/Ikpoba-Okha
          </h2>
          <p style={{ color: "#E8F5E9", fontSize: 17, lineHeight: 1.75, maxWidth: 580, margin: "0 auto" }}>
            Six transformative pillars designed to unlock the full potential of our constituency and people.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div key={i}
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "36px 32px", transition: "transform 0.25s, background 0.25s", cursor: "default", borderTop: `3px solid ${pillar.color}` }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}>
                <div style={{ width: 52, height: 52, borderRadius: 10, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                  <Icon size={26} color={pillar.color} />
                </div>
                <div style={{ color: "#ffffff", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", marginBottom: 10 }}>{pillar.tag.toUpperCase()}</div>
                <h3 style={{ color: "#ffffff", fontWeight: 700, fontSize: 20, marginBottom: 14 }}>{pillar.title}</h3>
                <p style={{ color: "#ffffff", fontSize: 14, lineHeight: 1.7 }}>{pillar.desc}</p>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: "center", marginTop: 64 }}>
          <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, padding: "20px 36px" }}>
            <div style={{ color: "#FFFFFF", fontWeight: 700, fontSize: 16 }}>"A Strong Voice. A Greater Future for Our People."</div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { #vision > div > div:nth-child(2) { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 600px) { #vision > div > div:nth-child(2) { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}