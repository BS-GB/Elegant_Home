import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/home/HeroSection";
import AboutSection from "./components/home/AboutSection";
import ServicesSection from "./components/home/ServicesSection";
import PortfolioSection from "./components/portfolio/PortfolioSection";
import ContactSection from "./components/home/ContactSection";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        <HeroSection />

        <AboutSection />

        <ServicesSection />

        <PortfolioSection />

        <ContactSection />

      </main>
    </div>
  );
}

export default App;