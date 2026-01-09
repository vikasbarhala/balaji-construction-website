import { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Hero from './components/Hero';
import About from './components/About';
import Footer from './components/Footer';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import WhatsAppButton from './components/whatsAppButton';



function App() {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      AOS.init({ duration: 1000, once: false }); 
    }, 800); 
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="min-h-screen overflow-hidden">
      <Hero />
      <About />
      <Services />
      <Projects /> 
      <Contact />
      <Footer />
      <WhatsAppButton />
     
      
    </div>
  );
}

export default App;
