import About from "@/components/About";
import GuestbookSection from "@/components/GuestbookSection";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import SiteFooter from "@/components/layout/SiteFooter";

export default function Home() {
  return (
    <main className="min-h-dvh">
      <Hero />
      <About />
      <Timeline />
      <Skills />
      <Projects />
      <GuestbookSection />
      <SiteFooter />
    </main>
  );
}
