import React from "react";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full bg-gradient-to-b from-black/80 via-black/70 to-black/90 text-white py-20 overflow-hidden"
    >
      {/* Decorative background blur */}
      <div className="absolute inset-0 backdrop-blur-sm bg-[url('/estate1.jpg')] bg-cover bg-center opacity-20"></div>

      <div className="relative z-10 container mx-auto px-6 md:px-16 lg:px-24 flex flex-col md:flex-row items-center gap-16">
        {/* Left Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img data-aos="fade-right"
            src={assets.home4}
            alt="Luxury Property"
            className="rounded-2xl shadow-lg w-full max-w-lg object-cover"
          />
        </div>

        {/* Right Content */}
        <div data-aos="fade-left" className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-semibold mb-4">
            About{" "}
            <span className="text-yellow-400 underline underline-offset-8 decoration-2">
              Our Brand
            </span>
          </h2>
          <p className="text-gray-300 text-lg mb-6 max-w-lg">
            Passionate About Properties, Dedicated to Your Vision.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-8 w-full mb-10">
            <div>
              <p className="text-4xl font-bold text-yellow-400">10+</p>
              <p className="text-gray-300">Years of Excellence</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-yellow-400">12+</p>
              <p className="text-gray-300">Projects Completed</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-yellow-400">20+</p>
              <p className="text-gray-300">Mn. Sq. Ft. Delivered</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-yellow-400">25+</p>
              <p className="text-gray-300">Ongoing Projects</p>
            </div>
          </div>

          <p className="text-gray-300 mb-8 max-w-lg leading-relaxed">
            We’ve been redefining modern living for over a decade — combining
            design excellence with architectural innovation. Our spaces are
            crafted to inspire confidence, comfort, and connection, ensuring
            every home is more than just walls — it’s a lifestyle.
          </p>

          <button className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-300 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
