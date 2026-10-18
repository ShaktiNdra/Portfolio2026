
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Project";
import Resume from "./components/Resume";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-[#06142E] text-white">
      <Navbar />

      <main>
        <section id="home">
          <Header />
        </section>

        <About />
        <Projects />
        <Resume />
        <Contact />
      </main>
    </div>
  );
}
