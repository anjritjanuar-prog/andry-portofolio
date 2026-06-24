// app/page.tsx
import Header from "@/components/header";
import HeroSlider from "@/components/header-slider";
import AboutBlock from "@/components/AboutBlock";
import WorksSection from "@/components/WorksSection";
import DesignPractice from "@/components/DesignPractice";
import ContactFooter from "@/components/ContactFooter";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white text-[#181818]">
        <HeroSlider />
        <AboutBlock />
        <WorksSection />
        <DesignPractice />
        <ContactFooter />
      </main>
    </>
  );
}
