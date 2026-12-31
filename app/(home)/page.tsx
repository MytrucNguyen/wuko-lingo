import { Nav } from "@/app/_components/Nav";
import { Footer } from "@/app/_components/Footer";
import { BackgroundDoodles } from "./_components/BackgroundDoodles";
import { Hero } from "./_components/Hero";
import { HowItWorks } from "./_components/HowItWorks";
import { CtaBand } from "./_components/CtaBand";

export default function Home() {
  return (
    <>
      <BackgroundDoodles />
      <Nav />
      <main id="content" tabIndex={-1}>
        <Hero />
        <div className="wave-divider" aria-hidden="true"></div>
        <HowItWorks />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
