import { Hero } from "@/components/sections/hero";
import { ClinicalFocus } from "@/components/sections/clinical-focus";
import { AboutPreview } from "@/components/sections/about-preview";

export default function Home() {
  return (
    <>
      <Hero />
      <ClinicalFocus />
      <AboutPreview />
    </>
  );
}
