import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyEmailBar } from "@/components/layout/StickyEmailBar";
import { TrailMap, type Waypoint } from "@/components/layout/TrailMap";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { WindingPath } from "@/components/ui/WindingPath";
import { site } from "@/content/site";

const WAYPOINTS: Waypoint[] = [
  { id: "top", label: "Trailhead" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "process", label: "Process" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function HomePage() {
  return (
    <>
      <TrailMap waypoints={WAYPOINTS} />
      <Header />
      <main>
        <Hero />
        <Work />
        <WindingPath />
        <Skills />
        <WindingPath />
        <Process />
        <WindingPath />
        <About />
        <WindingPath />
        <Contact />
      </main>
      <Footer />
      <StickyEmailBar email={site.email} />
    </>
  );
}
