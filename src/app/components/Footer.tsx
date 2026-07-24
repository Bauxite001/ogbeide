import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import campaignLogo from "../../imports/IMG-20260618-WA0005-1.jpg";

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/share/1H9TkP9XBG/?mibextid=wwXIfr" },
  { icon: Twitter, label: "X (Twitter)", href: "#" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/exquisiteog?igsh=dXhpbGZkZWdqNjYz" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

export function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="contact" style={{ background: "#008751", fontFamily: "'Inter', sans-serif" }}>
      <div style={{ background: "#FFFFFF", padding: "56px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 40 }}>
          {[
            { icon: MapPin, label: "Constituency Office", value: "Egor/Ikpoba-Okha Federal Constituency\nEdo State, Nigeria" },
            { icon: Mail, label: "Email", value: "contact@ogbeide2027.ng" },
            { icon: Phone, label: "Phone", value: "+234 800 OGBEIDE" },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
              <div style={{ width: 44, height: 44, background: "#008751", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={20} color="#ffffff" />
              </div>
              <div>
                <div style={{ color: "#008751", fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{label}</div>
                <div style={{ color: "#333333", fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-line" }}>{value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 2rem 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 56 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <img src={campaignLogo} alt="Logo" style={{ height: 44, width: "auto", objectFit: "contain" }} />
              <div>
                <div style={{ color: "#ffffff", fontWeight: 700, fontSize: 15 }}>Ogbeide Ifaluyi-Isibor</div>
                <div style={{ color: "#DC143C", fontSize: 11, letterSpacing: "0.1em" }}>PDP · HOUSE OF REPRESENTATIVES</div>
              </div>
            </div>
            <p style={{ color: "#CCCCCC", fontSize: 14, lineHeight: 1.75, marginBottom: 24 }}>
              Vision. Competence. Service.<br />
              Building a digital, prosperous future for Egor/Ikpoba-Okha Federal Constituency and Edo State.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} aria-label={label}
                  style={{ width: 40, height: 40, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", transition: "background 0.2s, color 0.2s", textDecoration: "none" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#DC143C"; (e.currentTarget as HTMLElement).style.color = "#ffffff"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)"; (e.currentTarget as HTMLElement).style.color = "#FFFFFF"; }}>
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div style={{ color: "#ffffff", fontWeight: 700, fontSize: 14, marginBottom: 20, letterSpacing: "0.08em" }}>QUICK LINKS</div>
            {["#about", "#vision", "#achievements", "#gallery"].map(href => (
              <button key={href} onClick={() => handleNav(href)}
                style={{ display: "block", background: "none", border: "none", color: "#CCCCCC", fontSize: 14, padding: "6px 0", cursor: "pointer", fontFamily: "'Inter', sans-serif", transition: "color 0.2s", textAlign: "left" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#DC143C")}
                onMouseLeave={e => (e.currentTarget.style.color = "#CCCCCC")}>
                {href.replace("#", "").charAt(0).toUpperCase() + href.slice(2)}
              </button>
            ))}
          </div>

          <div>
            <div style={{ color: "#ffffff", fontWeight: 700, fontSize: 14, marginBottom: 20, letterSpacing: "0.08em" }}>MORE</div>
            {["#news", "#community", "#volunteer", "#contact"].map(href => (
              <button key={href} onClick={() => handleNav(href)}
                style={{ display: "block", background: "none", border: "none", color: "#CCCCCC", fontSize: 14, padding: "6px 0", cursor: "pointer", fontFamily: "'Inter', sans-serif", transition: "color 0.2s", textAlign: "left" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#DC143C")}
                onMouseLeave={e => (e.currentTarget.style.color = "#CCCCCC")}>
                {href === "#volunteer" ? "Get Involved" : href.replace("#", "").charAt(0).toUpperCase() + href.slice(2)}
              </button>
            ))}
          </div>

          <div>
            <div style={{ color: "#ffffff", fontWeight: 700, fontSize: 14, marginBottom: 20, letterSpacing: "0.08em" }}>PARTY</div>
            <div style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, padding: "16px 20px" }}>
              <div style={{ color: "#DC143C", fontWeight: 800, fontSize: 22, marginBottom: 4 }}>PDP</div>
              <div style={{ color: "#CCCCCC", fontSize: 12, lineHeight: 1.5 }}>Peoples Democratic Party<br />Egor/Ikpoba-Okha Chapter</div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ color: "#CCCCCC", fontSize: 13 }}>© 2026 Ogbeide Ifaluyi-Isibor Campaign. All rights reserved.</div>
          <div style={{ color: "#CCCCCC", fontSize: 13 }}>Authorised by the Ogbeide Ifaluyi-Isibor Campaign Organisation</div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer > div:first-child > div { grid-template-columns: 1fr !important; }
          footer > div:last-child > div:first-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          footer > div:last-child > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}