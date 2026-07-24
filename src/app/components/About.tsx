import { officeImg } from "../images";
import campaignLogo from "../../imports/IMG-20260618-WA0005-1.jpg";

const timeline = [
  { year: "Education", title: "B.Eng Production Engineering, UNIBEN", desc: "Graduated from the University of Benin with a Bachelor of Engineering degree in Production Engineering." },
  { year: "Advanced", title: "Executive MBA (UK) & Tech Law", desc: "Earned an Executive MBA from Metropolitan School of Business and Management (UK) and an Executive Diploma in Technology Law." },
  { year: "SON", title: "Standards Organisation of Nigeria", desc: "Began public service career as Standards Engineer, leading operations against counterfeit and substandard products." },
  { year: "2019–2024", title: "Commissioner for Digital Economy", desc: "Served as Commissioner for Digital Economy, Science, and Technology in Edo State under Governor Godwin Obaseki — expanding digital skills training, deploying technology hubs, and linking local youth to global freelancing economies." },
  { year: "PDP", title: "State Organizing Secretary", desc: "Appointed State Organizing Secretary for the Peoples Democratic Party (PDP) in Edo State, serving as key party spokesperson and actively contesting administrative actions of the subsequent APC government under Governor Monday Okpebholo." },
  { year: "Current", title: "House of Representatives Aspirant", desc: "Running for National Assembly's House of Representatives for Egor/Ikpoba-Okha Federal Constituency — focused on technical education, local mini-tech hubs, and economic empowerment for youth." },
  { year: "Legacy", title: "Following a Family Tradition", desc: "Son of the late Right Honourable Sir Ifaluyi Isibor, an accomplished geologist who previously represented the same Egor/Ikpoba-Okha Federal Constituency at the National Assembly." },
];

export function About() {
  return (
    <section id="about" style={{ background: "#ffffff", padding: "100px 0", fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ marginBottom: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 40, height: 2, background: "#008751" }} />
            <span style={{ color: "#008751", fontSize: 12, fontWeight: 700, letterSpacing: "0.18em" }}>BIOGRAPHY</span>
          </div>
          <h2 style={{ color: "#008751", fontWeight: 800, lineHeight: 1.15, marginBottom: 20 }}>
            A Life of Service,<br />
            <span style={{ color: "#DC143C" }}>Engineering & Leadership</span>
          </h2>
          <p style={{ color: "#333333", fontSize: 17, lineHeight: 1.75, maxWidth: 640 }}>
            Ogbeide Ifaluyi-Isibor is a Nigerian engineer, public servant, and politician who serves as the State Organizing Secretary of the Peoples Democratic Party (PDP) in Edo State. He is widely recognized for his tenure as the Commissioner for Digital Economy, Science, and Technology in Edo State under the administration of former Governor Godwin Obaseki. Currently, he is actively campaigning as a PDP aspirant to represent the Egor/Ikpoba-Okha Federal Constituency in the National Assembly's House of Representatives.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
          <div>
            <div style={{ position: "relative", borderRadius: 12, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,135,81,0.15)", background: "#f0f9f4" }}>
              <img src={campaignLogo} alt="Hon. Engr. Ogbeide Ifaluyi-Isibor" style={{ width: "100%", height: 480, objectFit: "cover", objectPosition: "top center", display: "block" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,135,81,0.88) 0%, transparent 50%)" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "32px 28px" }}>
                <p style={{ color: "#ffffff", fontSize: 16, lineHeight: 1.65, fontStyle: "italic", marginBottom: 16, opacity: 0.92 }}>
                  "Technology is the great equaliser. When we invest in digital infrastructure and human capital, we invest in every citizen's future."
                </p>
                <div style={{ color: "#DC143C", fontSize: 14, fontWeight: 600 }}>— Hon. Engr. Ogbeide Ifaluyi-Isibor</div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
              {[
                { label: "Origin", value: "Edo State, Nigeria" },
                { label: "Party", value: "PDP" },
                { label: "Constituency", value: "Egor/Ikpoba-Okha" },
                { label: "Profession", value: "Engineer & Public Servant" },
              ].map((item) => (
                <div key={item.label} style={{ background: "#f0f9f4", borderRadius: 8, padding: "16px 20px", borderLeft: "3px solid #008751" }}>
                  <div style={{ color: "#008751", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", marginBottom: 6 }}>{item.label.toUpperCase()}</div>
                  <div style={{ color: "#333333", fontWeight: 700, fontSize: 15 }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 20, top: 0, bottom: 0, width: 2, background: "linear-gradient(to bottom, #008751, #DC143C, #008751)", opacity: 0.35 }} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              {timeline.map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 24, paddingBottom: 36 }}>
                  <div style={{ flexShrink: 0, width: 40, display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{ width: 12, height: 12, borderRadius: "50%", background: i % 2 === 0 ? "#008751" : "#DC143C", border: "3px solid #ffffff", boxShadow: "0 0 0 2px " + (i % 2 === 0 ? "#008751" : "#DC143C"), marginTop: 4, zIndex: 1 }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: i % 2 === 0 ? "#008751" : "#DC143C", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", marginBottom: 6 }}>{item.year}</div>
                    <div style={{ color: "#333333", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{item.title}</div>
                    <div style={{ color: "#666666", fontSize: 14, lineHeight: 1.65 }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about > div > div:last-child { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}