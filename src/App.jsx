import AOS from "aos";
import { useState, useEffect } from "react";
import "aos/dist/aos.css";

import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import WhyUs from "./components/sections/WhyUs";
import Footer from "./components/sections/Footer";
import Services from "./components/sections/Services";
import Education from "./components/sections/Education";
import PricingSection from "./components/sections/PricingSection";
import LoadingSpinner from "./components/ui/LoadingSpinner";
import ScrollToTopButton from "./components/ui/ScrollToTopButton";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      AOS.init({ duration: 1000, once: false });
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <Education />
      <PricingSection /> {/* Only section with pt-16, others are pt-8. */}
      <Services /> {/* No pt because of its hero image. */}
      <WhyUs />
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}

export default App;
