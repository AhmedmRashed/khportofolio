import dynamic from "next/dynamic";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Navbar } from "@/components/sections/navbar";
import { Pricing } from "@/components/sections/pricing";
import { Services } from "@/components/sections/services";
import { Resume } from "@/components/sections/resume";

const BmiCalculator = dynamic(
  () => import("@/components/sections/bmi-calculator").then((mod) => mod.BmiCalculator),
  {
    ssr: false,
    loading: () => (
      <div className="mx-auto h-72 w-full max-w-7xl animate-pulse rounded-lg bg-black/10 dark:bg-white/10" />
    )
  }
);

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Resume />
        <BmiCalculator />
        <Pricing />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
