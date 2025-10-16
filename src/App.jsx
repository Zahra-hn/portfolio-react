import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Project from "./components/Projects";
import Recommendations from "./components/Recommendations";
import Contact from "./components/Contact";
import Projects from "./components/Projects";

function App() {
  return (
    <div className="font-sans bg-slate-950 text-white min-h-screen">
      {/* Navbar خارج از container اصلی */}
      <Navbar />

      {/* محتوای اصلی */}
      <main className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 space-y-24 py-16">
        <section id="about"><About /></section>
        <section id="skills"><Skills /></section>
        <section id="experience"><Experience /></section>
        <section id="projects"><Projects /></section>
        <section id="recommendations"><Recommendations /></section>
        <section id="contact"><Contact /></section>
      </main>
    </div>
  );
}

export default App;
