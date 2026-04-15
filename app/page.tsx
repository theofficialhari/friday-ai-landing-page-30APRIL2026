import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";

export default function Home() {
  return (
    <main className="fixed inset-0 overflow-hidden noise-overlay">
      <Navigation />
      <HeroSection />
    </main>
  );
}
