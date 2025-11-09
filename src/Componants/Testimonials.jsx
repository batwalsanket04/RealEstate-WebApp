import React from "react";
import { testimonialsData } from "../assets/assets";
import { Star } from "lucide-react";

const Testimonials = () => {
  return (
    <section 
      id="testimonials"
      className="container mx-auto py-16 px-6 md:px-20 lg:px-32 text-center text-white"
    >
      {/* Heading */}
      <div className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-3 text-gray-500">
          Customer <span className="text-[#FACC15]">Testimonials</span>
        </h1>
        <p className="text-gray-400">
          Real Stories From Those Who Found Home With Us
        </p>
      </div>

      {/* Testimonials Grid */}
      <div data-aos="fade-up" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonialsData.map((item, index) => (
          <div 
            key={index}
            className="bg-[#0F172A]/70 border border-gray-700 rounded-2xl p-8 text-left shadow-lg hover:shadow-[#FACC15]/30 transition duration-300"
          >
            {/* Image + Name */}
            <div   className="flex items-center gap-4 mb-4">
              <img
                src={item.image}
                alt={item.alt || item.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-[#FACC15]"
              />
              <div>
                <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                <p className="text-gray-400 text-sm">{item.title}</p>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: Math.floor(item.rating) }, (_, i) => (
                <Star
                  key={i}
                  size={18}
                  className="text-[#FACC15] fill-[#FACC15]"
                />
              ))}
              {item.rating % 1 !== 0 && (
                <Star
                  size={18}
                  className="text-[#FACC15] fill-[#FACC15]/50"
                />
              )}
            </div>

            {/* Feedback */}
            <p className="text-gray-300 italic leading-relaxed">
              “{item.text}”
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
