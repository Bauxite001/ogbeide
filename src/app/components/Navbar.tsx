import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import campaignLogo from "../../imports/cddad21a-a3e8-4ad4-9d0c-bcff758b9e70.png";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Vision", href: "#vision" },
  { label: "Achievements", href: "#achievements" },
  { label: "Gallery", href: "#gallery" },
  { label: "News", href: "#news" },
  { label: "Community", href: "#community" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, transition: "background 0.3s, box-shadow 0.3s", background: scrolled ? "#008751" : "transparent", boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.18)" : "none", fontFamily: "'Inter', sans-serif" }}>
      <div className="nav-inner" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72, gap: 12 }}>
        <div className="nav-brand" style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0, overflow: "hidden" }}>
          <img className="nav-logo" src={campaignLogo} alt="Logo" style={{ height: 50, width: "auto", objectFit: "contain", flexShrink: 0 }} />
          <div style={{ minWidth: 0, overflow: "hidden" }}>
            <div className="nav-name" style={{ color: "#ffffff", fontWeight: 700, fontSize: 14, lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Ogbeide Ifaluyi-Isibor</div>
            <div className="nav-tag" style={{ color: "#DC143C", fontSize: 11, fontWeight: 500, letterSpacing: "0.08em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>PDP · HOUSE OF REPRESENTATIVES</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="hidden-mobile">
          {navLinks.map((link) => (
            <button key={link.href} onClick={() => handleNav(link.href)}
              style={{ background: "none", border: "none", color: "#FFFFFF", fontSize: 14, fontWeight: 500, cursor: "pointer", letterSpacing: "0.02em", transition: "color 0.2s", padding: 0, fontFamily: "'Inter', sans-serif" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#DC143C")}
              onMouseLeave={e => (e.currentTarget.style.color = "#FFFFFF")}>
              {link.label}
            </button>
          ))}
          <button onClick={() => handleNav("#volunteer")}
            style={{ background: "#DC143C", color: "#ffffff", border: "none", borderRadius: 4, padding: "10px 24px", fontWeight: 700, fontSize: 14, cursor: "pointer", letterSpacing: "0.04em", fontFamily: "'Inter', sans-serif", transition: "background 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.background = "#B71C1C")}
            onMouseLeave={e => (e.currentTarget.style.background = "#DC143C")}>
            JOIN THE MOVEMENT
          </button>
        </div>

        <button className="show-mobile" onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", color: "#ffffff", cursor: "pointer", display: "none" }}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div style={{ background: "#008751", borderTop: "1px solid rgba(255,255,255,0.2)", padding: "1rem 2rem 1.5rem" }}>
          {navLinks.map((link) => (
            <button key={link.href} onClick={() => handleNav(link.href)}
              style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", color: "#FFFFFF", fontSize: 16, fontWeight: 500, cursor: "pointer", padding: "12px 0", fontFamily: "'Inter', sans-serif", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              {link.label}
            </button>
          ))}
          <button onClick={() => handleNav("#volunteer")}
            style={{ display: "block", width: "100%", textAlign: "center", marginTop: 16, background: "#DC143C", color: "#ffffff", border: "none", borderRadius: 4, padding: "12px 0", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Inter', sans-serif" }}>
            JOIN THE MOVEMENT
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) { .hidden-mobile { display: none !important; } .show-mobile { display: flex !important; flex-shrink: 0; } }
        @media (max-width: 480px) {
          .nav-inner { padding: 0 1rem !important; }
          .nav-logo { height: 38px !important; }
          .nav-name { font-size: 12px !important; }
          .nav-tag { font-size: 9px !important; letter-spacing: 0.04em !important; }
        }
      `}</style>
    </nav>
  );
}