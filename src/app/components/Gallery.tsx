import { useState } from "react";
import { X } from "lucide-react";
import { rallyImg, outreachImg, officeImg, portraitImg, campaignImg } from "../images";

const photos = [
  { src: rallyImg, caption: "EDO 2024 — Receiving new PDP members into the party", category: "Community" },
  { src: outreachImg, caption: "Community outreach — Engaging constituents across the LGA", category: "Outreach" },
  { src: officeImg, caption: "In the Edo State Executive Council chambers", category: "Government" },
  { src: portraitImg, caption: "Hon. Engr. Ogbeide Ifaluyi-Isibor — Official portrait", category: "Portrait" },
  { src: campaignImg, caption: "PDP Campaign — Vote Ogbeide Ifaluyi-Isibor for House of Representatives", category: "Campaign" },
];

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" style={{ background: "#ffffff", padding: "100px 0", fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 40, height: 2, background: "#008751" }} />
            <span style={{ color: "#008751", fontSize: 12, fontWeight: 700, letterSpacing: "0.18em" }}>MEDIA GALLERY</span>
            <div style={{ width: 40, height: 2, background: "#008751" }} />
          </div>
          <h2 style={{ color: "#008751", fontWeight: 800, lineHeight: 1.15, marginBottom: 16 }}>
            On the Ground, <span style={{ color: "#DC143C" }}>With the People</span>
          </h2>
          <p style={{ color: "#333333", fontSize: 16, maxWidth: 520, margin: "0 auto" }}>
            From government chambers to community streets — a life of purposeful service.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {photos.map((photo, i) => (
            <div
              key={i}
              onClick={() => setLightbox(i)}
              style={{
                borderRadius: 10, overflow: "hidden", cursor: "pointer", position: "relative",
                gridColumn: i === 0 ? "1 / 3" : undefined,
                aspectRatio: i === 0 ? "16/9" : "4/3",
                background: "#E8F5E9",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                transition: "transform 0.25s, box-shadow 0.25s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.02)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(0,135,81,0.25)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)"; }}
            >
              <img src={photo.src} alt={photo.caption} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <div className="gal-overlay" style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,135,81,0.8) 0%, transparent 55%)", opacity: 0, transition: "opacity 0.25s" }} />
              <div className="gal-text" style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px", opacity: 0, transform: "translateY(8px)", transition: "all 0.25s" }}>
                <span style={{ background: "#DC143C", color: "#ffffff", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 3, letterSpacing: "0.1em" }}>{photo.category}</span>
                <p style={{ color: "#ffffff", fontSize: 13, marginTop: 8, lineHeight: 1.5 }}>{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.93)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} onClick={() => setLightbox(null)}>
          <button onClick={() => setLightbox(null)} style={{ position: "absolute", top: 24, right: 24, background: "rgba(0,135,81,0.2)", border: "1px solid rgba(0,135,81,0.4)", borderRadius: "50%", width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#008751" }}>
            <X size={22} />
          </button>
          <div style={{ maxWidth: 900, maxHeight: "85vh" }} onClick={e => e.stopPropagation()}>
            <img src={photos[lightbox].src} alt={photos[lightbox].caption} style={{ maxWidth: "100%", maxHeight: "80vh", objectFit: "contain", borderRadius: 8, display: "block" }} />
            <div style={{ color: "#E8F5E9", textAlign: "center", marginTop: 16, fontSize: 14 }}>{photos[lightbox].caption}</div>
          </div>
        </div>
      )}

      <style>{`
        #gallery > div > div:last-child > div:hover .gal-overlay { opacity: 1; }
        #gallery > div > div:last-child > div:hover .gal-text { opacity: 1 !important; transform: translateY(0) !important; }
        @media (max-width: 900px) {
          #gallery > div > div:last-child { grid-template-columns: 1fr 1fr !important; }
          #gallery > div > div:last-child > div:first-child { grid-column: 1 / -1 !important; }
        }
        @media (max-width: 600px) {
          #gallery > div > div:last-child { grid-template-columns: 1fr !important; }
          #gallery > div > div:last-child > div:first-child { grid-column: 1 !important; }
        }
      `}</style>
    </section>
  );
}