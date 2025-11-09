import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projectsData } from "../assets/assets";

const Projects = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % projectsData.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? projectsData.length - 1 : prev - 1
    );
  };

  return (
    <section data-aos="fade-left"
      id="projects"
      className="relative w-full bg-[#0F172A] text-white py-20 px-6 md:px-20 lg:px-32 overflow-hidden"
    >
      {/* Section Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-2">
          Projects{" "}
          <span className="text-yellow-400 underline underline-offset-8 decoration-2">Completed</span>
        </h1>
        <p className="text-gray-400 text-lg">
          Crafting Spaces, Building Legacies — Explore Our Portfolio
        </p>
      </div>

      {/* Slider Container */}
      <div className="relative max-w-5xl mx-auto">
        {/* Project Slide */}
        <div className="relative w-full h-[400px] rounded-xl overflow-hidden shadow-lg">
          <img
            src={projectsData[current].image}
            alt={projectsData[current].title}
            className="w-full h-full object-cover transition-all duration-500"
          />

          {/* Overlay info */}
          <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6">
            <h2 className="text-2xl font-semibold mb-1 text-[#FACC15]">
              {projectsData[current].title}
            </h2>
             <p className="text-gray-300 text-sm max-w-lg">
              {projectsData[current].price} | {projectsData[current].location}
            </p>
             
          </div>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-black/40 hover:bg-[#FACC15] hover:text-[#0F172A] p-3 rounded-full transition"
          aria-label="Previous project"
        >
          <ArrowLeft size={24} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-black/40 hover:bg-[#FACC15] hover:text-[#0F172A] p-3 rounded-full transition"
          aria-label="Next project"
        >
          <ArrowRight size={24} />
        </button>
      </div>

      {/* Dots Navigation */}
      <div className="flex justify-center mt-8 space-x-2">
        {projectsData.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
              index === current
                ? "bg-[#FACC15] scale-110"
                : "bg-gray-500 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
