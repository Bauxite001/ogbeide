import { Calendar, ArrowRight } from "lucide-react";

const articles = [
  { date: "June 2024", category: "Press Release", title: "Ogbeide Ifaluyi-Isibor Declares Candidacy for House of Representatives", excerpt: "Hon. Engr. Ogbeide Ifaluyi-Isibor has formally declared his candidacy for the House of Representatives under the Peoples Democratic Party, Egor/Ovia-Okha Federal Constituency, pledging a transformative agenda for the people of Edo.", highlight: true },
  { date: "March 2024", category: "Community", title: "New PDP Members Reception in Egor Constituency — EDO 2024", excerpt: "Hundreds of residents from across the Egor Local Government Area were formally received into the PDP fold at a vibrant community event, reflecting the growing momentum of the movement.", highlight: false },
  { date: "November 2023", category: "Government", title: "Digital Economy Commissioner Champions Broadband Expansion for Edo", excerpt: "As Commissioner for Digital Economy, Science and Technology, Ogbeide Ifaluyi-Isibor presented a landmark broadband connectivity proposal aimed at extending internet access to underserved communities across Edo State.", highlight: false },
  { date: "August 2023", category: "Youth", title: "Youth Coding Summit: Building the Next Generation of Edo Technologists", excerpt: "The state ministry hosted a major coding summit bringing together over 2,000 young people from across Edo's 18 local government areas for intensive training in software development and digital entrepreneurship.", highlight: false },
  { date: "April 2023", category: "Innovation", title: "Edo Innovation Hub Initiative Launched Under Digital Economy Mandate", excerpt: "A new initiative to establish technology innovation hubs in major Edo towns was unveiled, providing workspace, mentorship, and seed funding access for early-stage technology startups.", highlight: false },
  { date: "January 2023", category: "Policy", title: "Smart Governance: E-Government Services Rolled Out Across Edo LGAs", excerpt: "Under the digital economy agenda, electronic government services were extended to local government areas — reducing bureaucracy, improving transparency, and making public services more accessible.", highlight: false },
];

export function News() {
  return (
    <section id="news" style={{ background: "#008751", padding: "100px 0", fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ marginBottom: 56 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 40, height: 2, background: "#DC143C" }} />
            <span style={{ color: "#FFFFFF", fontSize: 12, fontWeight: 700, letterSpacing: "0.18em" }}>LATEST NEWS</span>
          </div>
          <h2 style={{ color: "#ffffff", fontWeight: 800, lineHeight: 1.15 }}>
            News & <span style={{ color: "#DC143C" }}>Updates</span>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {articles.map((a, i) => (
            <div key={i}
              style={{ background: a.highlight ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.04)", border: `1px solid ${a.highlight ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.06)"}`, borderLeft: `3px solid ${a.highlight ? "#DC143C" : "#FFFFFF"}`, borderRadius: 10, padding: "28px", transition: "background 0.2s, transform 0.2s", cursor: "pointer" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.2)"; (e.currentTarget as HTMLElement).style.transform = "translateX(4px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = a.highlight ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.04)"; (e.currentTarget as HTMLElement).style.transform = "translateX(0)"; }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <span style={{ background: a.highlight ? "#DC143C" : "rgba(255,255,255,0.2)", color: "#ffffff", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 3, letterSpacing: "0.1em" }}>
                  {a.category.toUpperCase()}
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#E8F5E9" }}>
                  <Calendar size={12} />
                  <span style={{ fontSize: 12 }}>{a.date}</span>
                </div>
              </div>
              <h3 style={{ color: "#ffffff", fontWeight: 700, fontSize: 17, lineHeight: 1.4, marginBottom: 12 }}>{a.title}</h3>
              <p style={{ color: "#E8F5E9", fontSize: 13, lineHeight: 1.7, marginBottom: 16 }}>{a.excerpt}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#DC143C", fontSize: 13, fontWeight: 600 }}>
                <span>Read more</span><ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`@media (max-width: 900px) { #news > div > div:last-child { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}