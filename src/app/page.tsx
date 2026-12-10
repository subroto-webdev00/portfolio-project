import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import FeaturedProjects from "@/components/FeaturedProjects";
import ExperienceEducation from "@/components/ExperienceEducation";
import Blog from "@/components/Blog";
import GetInTouch from "@/components/GetInTouch";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <FeaturedProjects />
      <ExperienceEducation />
      <Blog />
      <GetInTouch />
      <Footer />
    </div>
  );
}
