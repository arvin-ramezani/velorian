import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { ServicesSection } from "@/components/ServicesSection";
import { WorkSection } from "@/components/WorkSection";
import { ProcessSection } from "@/components/ProcessSection";
import { CtaSection } from "@/components/CtaSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { PageSkeleton } from "@/components/PageSkeleton";
import { usePageReady } from "@/hooks/usePageReady";

export default function Home() {
  const ready = usePageReady(550);

  return (
    <>
      {/* Skeleton overlays the page and fades out once fonts + min-delay are done */}
      <PageSkeleton visible={!ready} />

      <div
        className={`min-h-screen bg-background text-foreground selection:bg-primary/30 transition-opacity duration-500 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        <Navbar />
        <main>
          <HeroSection />
          <TrustStrip />
          <ServicesSection />
          <WorkSection />
          <ProcessSection />
          <CtaSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
