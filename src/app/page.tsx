import { Navbar } from "@/components/ui/Navbar";
import { HeroScroll } from "@/components/sections/HeroScroll";
import { Biometrics } from "@/components/sections/Biometrics";
import { Experience } from "@/components/sections/Experience";
import { Showcase } from "@/components/sections/Showcase";
import { Connect } from "@/components/sections/Connect";

export default function Home() {
  return (
    <main className="min-h-screen bg-obsidian text-white">
      <Navbar />
      <HeroScroll />
      <Biometrics />
      <Experience />
      <Showcase />
      <Connect />
    </main>
  );
}

