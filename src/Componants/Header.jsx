import React from "react";
import Navbar from "./Navbar";
import Aos from "aos";

const Header = () => {
  return (
    <div
      id="Header"
      className="relative min-h-screen bg-cover bg-center flex flex-col items-center w-full overflow-hidden"
      style={{ backgroundImage: "url('/estate1.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/90 via-[#0F172A]/70 to-black/80"></div>

      {/* Navbar */}
      <div className="relative z-20 w-full">
        <Navbar />
      </div>

      {/* Hero Content */}
     
      <div data-aos="fade-up" className="relative z-20 container text-center mx-auto px-6 md:px-16 lg:px-32 text-white mt-32">
        <h2 className="text-4xl sm:text-6xl md:text-[78px] font-extrabold leading-tight tracking-tight max-w-4xl mx-auto drop-shadow-lg">
          Explore Homes That Fit <span className="text-[#FACC15]">Your Dreams</span>
        </h2>

        <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
          Discover premium real estate listings tailored to your lifestyle — find your next dream property with RealtyNest.
        </p>

        {/* Buttons */}
        <div className="mt-10 mb-5 flex flex-wrap justify-center gap-6">
          <a
            href="#projects"
            className="bg-[#FACC15] text-[#0F172A] font-semibold px-8 py-3 rounded-full hover:bg-[#EAB308] transition transform hover:scale-105"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="border-2 border-[#FACC15] px-8 py-3 rounded-full font-semibold text-[#FACC15] hover:bg-[#FACC15] hover:text-[#0F172A] transition transform hover:scale-105"
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* Subtle bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
    </div>
  );
};

export default Header;
 