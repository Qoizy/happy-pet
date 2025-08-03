import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./index.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PetSectionFeatures from "./components/PetSectionFeatures";
import AboutUs from "./components/AboutUs";
import FoodProduct from "./components/FoodProduct";
import CareAboutPet from "./components/CareAboutPet";
import DonationSection from "./components/DonationSection";
import Testimonial from "./components/Testimonial";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    AOS.init({ duration: 800, once: false });
  }, []);
  return (
    <>
      <div
        className="min-h-screen"
        style={{
          //   backgroundImage: "url('/paw-print.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
          backgroundPosition: "center",
        }}
      >
        <Navbar />
        <Hero />
        <PetSectionFeatures />
        <AboutUs />
        <FoodProduct />
        <CareAboutPet />
        <DonationSection />
        <Testimonial />
        <Footer />
      </div>
    </>
  );
}

export default App;
