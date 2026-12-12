import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Timeline from "../components/Timeline";
import Projects from "../components/Projects";
import Cafes from "../components/Cafes";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";

export default function Home() {
  return (
    <main>
      <Hero />
      <Reveal>
        <About />
      </Reveal>
      <Reveal>
        <Timeline />
      </Reveal>
      <Reveal>
        <Skills />
      </Reveal>
      <Reveal>
        <Projects />
      </Reveal>
      <Reveal>
        <Cafes />
      </Reveal>
      <Reveal>
        <Footer />
      </Reveal>
    </main>
  );
}
