import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { PortfolioIntro } from "@/components/ui/portfolio-intro";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <PortfolioIntro name={siteConfig.name} />
      <Hero />
      <About />
      <Skills />
      <TechStack />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />
    </>
  );
}
