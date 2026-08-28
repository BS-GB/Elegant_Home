import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/home/HeroSection";
import AboutSection from "./components/home/AboutSection";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        <HeroSection />

        <AboutSection />

        <section
          id="services"
          className="
            flex
            min-h-screen
            items-center
            justify-center
            bg-[#f8f6f1]
            px-6
          "
        >
          <h2 className="text-4xl font-bold text-[#111111]">
            خدماتنا
          </h2>
        </section>

        <section
          id="portfolio"
          className="
            flex
            min-h-screen
            items-center
            justify-center
            bg-white
            px-6
          "
        >
          <h2 className="text-4xl font-bold text-[#111111]">
            أعمالنا
          </h2>
        </section>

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