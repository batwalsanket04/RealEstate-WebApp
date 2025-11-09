import React, { useEffect, useState } from "react";
import { Menu, X, User } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [isOpen]);

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 left-0 w-full z-50 bg-[#0F172A]/90 backdrop-blur-md border-b border-gray-700 shadow-md">
      <div className="container mx-auto max-w-7xl flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl md:text-3xl font-bold text-[#FACC15] tracking-tight">
          RealtyNest
        </h1>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center space-x-10 text-gray-100 font-medium">
          {["Home", "About", "Projects", "Testimonials"].map((item) => (
            <li
              key={item}
              onClick={() => handleScroll(item.toLowerCase())}
              className="cursor-pointer hover:text-[#FACC15] transition-colors duration-200"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="flex items-center space-x-6">
          <button className="hidden md:block bg-[#FACC15] text-[#0F172A] px-5 py-2 rounded-full font-medium hover:bg-[#EAB308] transition">
            Sign In
          </button>

          <User className="hidden md:block text-gray-100 text-2xl cursor-pointer hover:text-[#FACC15]" />

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-gray-100"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0F172A]/95 text-gray-100 border-t border-gray-700 px-6 py-4 space-y-4">
          {["Home", "About", "Projects", "Testimonials"].map((item) => (
            <div
              key={item}
              onClick={() => handleScroll(item.toLowerCase())}
              className="block hover:text-[#FACC15] transition cursor-pointer"
            >
              {item}
            </div>
          ))}

          <button
            className="w-full bg-[#FACC15] text-[#0F172A] px-4 py-2 rounded-full font-medium hover:bg-[#EAB308] transition"
            onClick={() => setIsOpen(false)}
          >
            Sign In
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
