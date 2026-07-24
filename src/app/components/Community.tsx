import { GraduationCap, Cpu, Heart, Sprout } from "lucide-react";

const areas = [
  { icon: GraduationCap, title: "Education", color: "#008751", points: ["Supporting public schools with digital learning infrastructure", "Scholarship funds for outstanding Edo students", "STEM curriculum expansion in secondary schools", "Adult literacy and digital skills programs"] },
  { icon: Cpu, title: "Technology", color: "#DC143C", points: ["Promoting innovation hubs and co-working spaces", "Supporting local tech startups and entrepreneurs", "Connecting graduates to technology employment opportunities", "Digital skills training centres in each LGA"] },
  { icon: Heart, title: "Youth Development", color: "#008751", points: ["Mentorship and leadership programs for young leaders", "Sports facilities and recreation centres", "Youth entrepreneurship grants and seed funding", "Career counselling and professional development"] },
  { icon: Sprout, title: "Economic Empowerment", color: "#DC143C", points: ["Microfinance support for women entrepreneurs", "Agricultural technology to modernise farming", "Market access programs for small traders", "Cooperative development and skills acquisition"] },
];

export function Community() {
  return (
    <section id="community" style={{ background: "#f0f9f4", padding: "100px 0", fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 40, height: 2, background: "#008751" }} />
            <span style={{ color: "#008751", fontSize: 12, fontWeight: 700, letterSpacing: "0.18em" }}>COMMUNITY IMPACT</span>
            <div style={{ width: 40, height: 2, background: "#008751" }} />
          </div>
          <h2 style={{ color: "#008751", fontWeight: 800, lineHeight: 1.15, marginBottom: 20 }}>
            Investing in Every<br /><span style={{ color: "#DC143C" }}>Community We Serve</span>
          </h2>
          <p style={{ color: "#333333", fontSize: 17, lineHeight: 1.75, maxWidth: 560, margin: "0 auto" }}>
            Sustainable development starts at the grassroots. These focus areas guide how we prioritise resources and effort for lasting impact.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 28 }}>
          {areas.map((area, i) => {
            const Icon = area.icon;
            return (
              <div key={i} style={{ background: "#ffffff", borderRadius: 12, padding: "40px 36px", boxShadow: "0 4px 24px rgba(0,135,81,0.08)", border: "1px solid rgba(0,135,81,0.1)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
                  <div style={{ width: 54, height: 54, borderRadius: 12, background: "#E8F5E9", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={28} color={area.color} />
                  </div>
                  <h3 style={{ color: "#333333", fontWeight: 800, fontSize: 22 }}>{area.title}</h3>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                  {area.points.map((point, j) => (
                    <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: area.color, marginTop: 7, flexShrink: 0 }} />
                      <span style={{ color: "#666666", fontSize: 14, lineHeight: 1.65 }}>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`@media (max-width: 900px) { #community > div > div:last-child { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}