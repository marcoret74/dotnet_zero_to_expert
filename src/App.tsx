import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Curriculum from "./components/Curriculum";
import Showcase from "./components/Showcase";
import Architecture from "./components/Architecture";
import { Includes, Faq } from "./components/Extras";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink font-body text-paper antialiased">
      {/* -------- fondo ambiental en capas -------- */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
        <div className="bg-glow absolute inset-0" />
        <div className="bg-grid absolute inset-0" />
        <div className="noise absolute inset-0" />
      </div>

      <div className="relative z-10">
        <Nav />
        <main>
          <Hero />
          <Curriculum />
          <Showcase />
          <Architecture />
          <Includes />
          <Faq />
        </main>
        <Footer />
      </div>
    </div>
  );
}
