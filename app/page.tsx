import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";
import ScrollToTop from "./components/ScrollToTop";

export default function Home() {
  return (
    <main>
      <ScrollReveal />
      <ScrollToTop />
      <Nav />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
