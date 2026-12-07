import Header from "./components/Header";
import Intro from "./components/Intro";
import Hero from "./components/Hero";
import Legacy from "./components/Legacy";
import Gallery from "./components/Gallery";
import Letter from "./components/Letter";
import Journey from "./components/Journey";
import Wishes from "./components/Wishes";
import Finale from "./components/Finale";

export default function App() {
  return (
    <div className="min-h-screen bg-ivory">
      <a
        href="#life"
        className="fixed left-4 top-4 z-[200] -translate-y-24 bg-ivory px-4 py-3 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-ink shadow-lg transition-transform focus:translate-y-0"
      >
        Skip to the tribute
      </a>
      <Intro />
      <Header />
      <main>
        <Hero />
        <Legacy />
        <Gallery />
        <Letter />
        <Journey />
        <Wishes />
        <Finale />
      </main>
    </div>
  );
}
