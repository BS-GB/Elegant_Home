import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/home/HeroSection";
import AboutSection from "./components/home/AboutSection";
import ServicesSection from "./components/home/ServicesSection";
import PortfolioSection from "./components/portfolio/PortfolioSection";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        <HeroSection />

        <AboutSection />

        <ServicesSection />

        <PortfolioSection />

        <section
          id="contact"
          className="
            flex
            min-h-screen
            items-center
            justify-center
            bg-[#111111]
            px-6
            text-white
          "
        >
          <h2 className="text-4xl font-bold">
            تواصل معنا
          </h2>
        </section>
      </main>
    </div>
  );
}

export default App;