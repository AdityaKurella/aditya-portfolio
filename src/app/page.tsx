import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStrip from "@/components/TechStrip";
import Projects from "@/components/Projects";
import GridSections from "@/components/GridSections";
import TestimonialsContact from "@/components/TestimonialsContact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#faf8f5] dark:bg-[#090807] overflow-x-hidden selection:bg-gold selection:text-[#111111]">
      {/* Floating Navigation */}
      <Navbar />

      {/* Main Page Layout */}
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <Hero />

        {/* Trusted Technologies Strip */}
        <TechStrip />

        {/* Projects Section */}
        <Projects />

        {/* Services, Tech Stack & Process Column Grid */}
        <GridSections />

        {/* Testimonials & Contact Form Call-To-Action Panel */}
        <TestimonialsContact />
      </main>

      {/* Site Footer */}
      <Footer />
    </div>
  );
}
