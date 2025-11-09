import React from "react";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer  data-aos="fade-up" className="bg-[#0F172A] text-white py-10 px-6 md:px-20 lg:px-32 border-t border-gray-700">
      {/* Footer Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand / About */}
        <div>
          <h2 className="text-2xl font-bold text-[#FACC15] mb-3">RealtyNest</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Your trusted real estate partner — connecting people with their dream
            homes. Explore, discover, and invest with confidence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-[#FACC15]">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-[#FACC15] cursor-pointer transition">Home</li>
            <li className="hover:text-[#FACC15] cursor-pointer transition">About</li>
            <li className="hover:text-[#FACC15] cursor-pointer transition">Properties</li>
            <li className="hover:text-[#FACC15] cursor-pointer transition">Contact</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-[#FACC15]">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#FACC15] transition">
              <Facebook />
            </a>
            <a href="#" className="hover:text-[#FACC15] transition">
              <Instagram />
            </a>
            <a href="#" className="hover:text-[#FACC15] transition">
              <Twitter />
            </a>
            <a href="#" className="hover:text-[#FACC15] transition">
              <Linkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 my-6"></div>

      {/* Bottom Note */}
      <div className="text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} RealtyNest. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
