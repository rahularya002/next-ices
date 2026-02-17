import { Hero } from "@/components/Hero";
import { Accreditation } from "@/components/Accreditation";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Benefits } from "@/components/Benefits";
import { FeaturedCourse } from "@/components/FeaturedCourse";
import { UpcomingBatches } from "@/components/UpcomingBatches";
import { CTA } from "@/components/CTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Accreditation />
      <About />
      <Services />
      <Benefits />
      <FeaturedCourse />
      <UpcomingBatches />
      <CTA />
    </main>
  );
}
