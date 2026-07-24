import { useState } from "react";
import { CheckCircle } from "lucide-react";

const lgas = ["Egor", "Ovia North-East", "Ovia South-West", "Other"];
const interestOptions = ["Canvassing", "Event Volunteering", "Digital/Social Media", "Legal/Professional", "Youth Outreach", "Women's Mobilisation", "Transport/Logistics", "Other"];

export function GetInvolved() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", lga: "", skills: "", interests: [] as string[] });
  const [submitted, setSubmitted] = useState(false);

  const toggleInterest = (item: string) => {
    setForm(f => ({ ...f, interests: f.interests.includes(item) ? f.interests.filter(x => x !== item) : [...f.interests, item] }));
  };

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  const inputStyle: React.CSSProperties = {
    width: "100%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(0,135,81,0.25)",
    borderRadius: 6, padding: "14px 16px", color: "#ffffff", fontSize: 15,
    fontFamily: "'Inter', sans-serif", outline: "none", boxSizing: "border-box", transition: "border-color 0.2s",
  };

  return (
    <section id="volunteer" style={{ background: "linear-gradient(135deg, #008751 0%, #006B3F 100%)", padding: "100px 0", fontFamily: "'Inter', sans-serif", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: "40%", height: "100%", background: "rgba(220,20,60,0.08)", clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 40, height: 2, background: "#DC143C" }} />
            <span style={{ color: "#FFFFFF", fontSize: 12, fontWeight: 700, letterSpacing: "0.18em" }}>GET INVOLVED</span>
            <div style={{ width: 40, height: 2, background: "#DC143C" }} />
          </div>
          <h2 style={{ color: "#ffffff", fontWeight: 800, lineHeight: 1.15, marginBottom: 20 }}>
            Join the <span style={{ color: "#DC143C" }}>Movement</span>
          </h2>
          <p style={{ color: "#E8F5E9", fontSize: 17, lineHeight: 1.75, maxWidth: 540, margin: "0 auto" }}>
            The future of Egor/Ikpoba-Okha is built by the people who show up. Add your name to our growing team of volunteers and supporters.
          </p>
        </div>

        <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 16, padding: "52px 56px" }}>
          {submitted ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <CheckCircle size={64} color="#DC143C" style={{ margin: "0 auto 24px", display: "block" }} />
              <h3 style={{ color: "#ffffff", fontWeight: 800, fontSize: 28, marginBottom: 16 }}>Thank You for Joining!</h3>
              <p style={{ color: "#E8F5E9", fontSize: 16, lineHeight: 1.7 }}>
                Welcome to the movement, {form.name}. Our team will be in touch at <span style={{ color: "#DC143C" }}>{form.email}</span>.
              </p>
              <button onClick={() => setSubmitted(false)} style={{ marginTop: 32, background: "#DC143C", color: "#ffffff", border: "none", borderRadius: 6, padding: "14px 36px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Inter', sans-serif" }}>
                Register Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div>
                  <label style={{ display: "block", color: "#E8F5E9", fontSize: 13, fontWeight: 600, marginBottom: 8, letterSpacing: "0.06em" }}>FULL NAME *</label>
                  <input required style={inputStyle} value={form.name} placeholder="Firstname Lastname" onChange={e => setForm(f => ({ ...f, name: e.target.value }))} onFocus={e => (e.target.style.borderColor = "#DC143C")} onBlur={e => (e.target.style.borderColor = "rgba(0,135,81,0.25)")} />
                </div>
                <div>
                  <label style={{ display: "block", color: "#E8F5E9", fontSize: 13, fontWeight: 600, marginBottom: 8, letterSpacing: "0.06em" }}>EMAIL ADDRESS *</label>
                  <input required type="email" style={inputStyle} value={form.email} placeholder="you@example.com" onChange={e => setForm(f => ({ ...f, email: e.target.value }))} onFocus={e => (e.target.style.borderColor = "#DC143C")} onBlur={e => (e.target.style.borderColor = "rgba(0,135,81,0.25)")} />
                </div>
                <div>
                  <label style={{ display: "block", color: "#E8F5E9", fontSize: 13, fontWeight: 600, marginBottom: 8, letterSpacing: "0.06em" }}>PHONE NUMBER</label>
                  <input type="tel" style={inputStyle} value={form.phone} placeholder="+234 800 000 0000" onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} onFocus={e => (e.target.style.borderColor = "#DC143C")} onBlur={e => (e.target.style.borderColor = "rgba(0,135,81,0.25)")} />
                </div>
                <div>
                  <label style={{ display: "block", color: "#E8F5E9", fontSize: 13, fontWeight: 600, marginBottom: 8, letterSpacing: "0.06em" }}>LOCAL GOVERNMENT AREA</label>
                  <select style={{ ...inputStyle, appearance: "none", cursor: "pointer" }} value={form.lga} onChange={e => setForm(f => ({ ...f, lga: e.target.value }))} onFocus={e => (e.target.style.borderColor = "#DC143C")} onBlur={e => (e.target.style.borderColor = "rgba(0,135,81,0.25)")}>
                    <option value="" style={{ background: "#008751" }}>Select LGA</option>
                    {lgas.map(l => <option key={l} value={l} style={{ background: "#008751" }}>{l}</option>)}
                  </select>
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ display: "block", color: "#E8F5E9", fontSize: 13, fontWeight: 600, marginBottom: 8, letterSpacing: "0.06em" }}>PROFESSIONAL SKILLS</label>
                  <input style={inputStyle} value={form.skills} placeholder="e.g. Engineering, Law, Communications, IT..." onChange={e => setForm(f => ({ ...f, skills: e.target.value }))} onFocus={e => (e.target.style.borderColor = "#DC143C")} onBlur={e => (e.target.style.borderColor = "rgba(0,135,81,0.25)")} />
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ display: "block", color: "#E8F5E9", fontSize: 13, fontWeight: 600, marginBottom: 14, letterSpacing: "0.06em" }}>AREAS OF INTEREST</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {interestOptions.map(item => (
                      <button key={item} type="button" onClick={() => toggleInterest(item)}
                        style={{ background: form.interests.includes(item) ? "#DC143C" : "rgba(255,255,255,0.08)", color: "#ffffff", border: `1px solid ${form.interests.includes(item) ? "#DC143C" : "rgba(255,255,255,0.25)"}`, borderRadius: 6, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Inter', sans-serif", transition: "all 0.2s" }}>
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <button type="submit"
                style={{ marginTop: 36, width: "100%", background: "#DC143C", color: "#ffffff", border: "none", borderRadius: 6, padding: "18px 0", fontWeight: 800, fontSize: 16, cursor: "pointer", letterSpacing: "0.06em", fontFamily: "'Inter', sans-serif", transition: "background 0.2s, transform 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#B71C1C"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#DC143C"; e.currentTarget.style.transform = "translateY(0)"; }}>
                JOIN THE MOVEMENT
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          #volunteer form > div { grid-template-columns: 1fr !important; }
          #volunteer > div > div:last-child { padding: 32px 24px !important; }
        }
      `}</style>
    </section>
  );
}