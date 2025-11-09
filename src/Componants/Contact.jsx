import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";

const Contact = () => {

 const [data, setData] = useState("");

  const saveForm = async (event) => {
    event.preventDefault();
    setData("Sending..")
    const formData = new FormData(event.target);
    formData.append("access_key", "6ccd4a84-0b3a-4631-bb27-558add924212");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data2 = await response.json();
 if(data2.success)
 {
    setData(" ")
    toast.success("Form Submitted Successfully..!")
    event.target.reset();
 }
 else{
    console.log("Error",data2)
    toast.error(data2.message)
    setData( " ")
 }
  };




  return (
    <section data-aos="fade-up"
      id="contact"
      className="container mx-auto py-16 px-6 md:px-20 lg:px-32 text-white"
    >
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-3 text-gray-500">
          Get In <span className="text-[#FACC15]">Touch</span>
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Have questions or want to work with us? We'd love to hear from you!
        </p>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left side - Contact Info */}
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Mail className="text-[#FACC15]" />
            <div>
              <h3 className="text-lg font-semibold">Email</h3>
              <p className="text-gray-400">info@realtynest.com</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Phone className="text-[#FACC15]" />
            <div>
              <h3 className="text-lg font-semibold">Phone</h3>
              <p className="text-gray-400">+91 8805857546</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <MapPin className="text-[#FACC15]" />
            <div>
              <h3 className="text-lg font-semibold">Office</h3>
              <p className="text-gray-400">
                221B Hasbanees Bakhal Shanivar Peth ,Pune, India
              </p>
            </div>
          </div>
        </div>

        {/* Right side - Form */}
        <form className="bg-[#0F172A]/70 border border-gray-700 p-8 rounded-2xl shadow-lg space-y-5"
          onSubmit={saveForm}>
          <div>
            <label className="block text-gray-300 text-sm mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              required
              value={data.name}
              id="name"
              placeholder="Enter your name"
              className="w-full bg-transparent border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-[#FACC15] outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm mb-2">Email</label>
            <input
              type="email"
              name="email"
              required
              value={data.email}
            

              id="email"
              placeholder="Enter your email"
              className="w-full bg-transparent border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-[#FACC15] outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm mb-2">Message</label>
            <textarea
              rows="4"
              placeholder="Write your message..."
              name="message"
              required
              value={data.message}
           

              id="message"
              className="w-full bg-transparent border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-[#FACC15] outline-none resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 w-full bg-[#FACC15] text-[#0F172A] font-semibold py-2 rounded-full hover:bg-[#EAB308] transition"
          >
            <Send size={18} />
            {data ? data:"Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
