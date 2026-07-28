import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Vision } from "./components/Vision";
import { Achievements } from "./components/Achievements";
import { Gallery } from "./components/Gallery";
import { News } from "./components/News";
import { Community } from "./components/Community";
import { GetInvolved } from "./components/GetInvolved";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div style={{ fontFamily: "'Sora', sans-serif", overflowX: "hidden" }}>
      <Navbar />
      <Hero />
      <About />
      <Vision />
      <Achievements />
      <Gallery />
      <News />
      <Community />
      <GetInvolved />
      <Footer />
    </div>
  );
}
