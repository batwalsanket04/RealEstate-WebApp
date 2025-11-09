 import React, { useEffect } from 'react'
 import Navbar from './Componants/Navbar'
import Header from './Componants/Header'
import { BrowserRouter } from 'react-router-dom'
import About from './Componants/About'
import Projects from './Componants/Projects'
import Testimonials from './Componants/Testimonials'
import Contact from './Componants/Contact'
import Footer from './Componants/Footer'
import { ToastContainer,toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Aos from 'aos'
import 'aos/dist/aos.css'
 
 const App = () => {

   useEffect(() => {
    Aos.init({
      duration: 1000, // animation duration (ms)
      once: true,     // animate only once per element
    });
  }, []);
   return (
     <div className='w-full over'>
      
    <ToastContainer
  position="top-right"
  autoClose={2500}
  hideProgressBar={false}
  newestOnTop={false}
  closeOnClick
  pauseOnFocusLoss
  draggable
  pauseOnHover
  theme="dark"
  toastStyle={{
    backgroundColor: "rgba(15, 23, 42, 0.9)", // same dark bg (#0F172A)
    color: "#f8fafc",                         // white text
    borderRadius: "1rem",
    border: "1px solid rgba(250, 204, 21, 0.4)", // yellow border glow
    boxShadow: "0 0 15px rgba(250, 204, 21, 0.3)",
    backdropFilter: "blur(12px)",
    fontFamily: "Poppins, sans-serif",
  }}
  
/>


      <Header id="home"/>
      <About id="about" />
      <Projects id="projects"/>
      <Testimonials id="testimonials"/>
      <Contact id="contact" />
      <Footer/>

       
     </div>
   )
 }
 
 export default App
 