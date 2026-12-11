
import Navbar from "@/components/layout/navbar";
import Hero from "@/components/hero/hero";
import Bio from "@/components/sections/bio";
import Projects from "@/components/sections/projects";
import Skills from "@/components/sections/skills";
import Contact from "@/components/sections/contact";
import Expertise from "@/components/expertise/expertise";
import Credentials from "@/components/credentials/credentials";
import AiSection from "@/components/ai/ai-section";
import SocialMedia from "@/components/sections/social-media";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Bio />
        <Expertise />
        <Projects />
        <SocialMedia />
        <Credentials />
        <Skills />
        <AiSection />
        <Contact />
      </main>

      <footer className="footer">
        <a href="#home">
          ARUNI<span>.</span>
        </a>

        <p>DESIGNED & BUILT BY ARUNI · 2026</p>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}
