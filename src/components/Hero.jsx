import { useState } from 'react';
import heroImage from '../assets/hero.jpg';
import { ArrowRight, Menu, X, HomeIcon } from 'lucide-react';

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', link: '#home' },
    { name: 'About', link: '#about' },
    { name: 'Services', link: '#services' },
    { name: 'Project', link: '#projects' },
    { name: 'Contact Us', link: '#contact' },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden px-4">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      <div className="relative z-10 h-full flex flex-col">
        <nav className="w-full py-4">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3" data-aos="fade-down">
                <div className="p-2 bg-blue-500 rounded-lg">
                  <HomeIcon className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-white">Balaji Construction</span>
              </div>

              <div className="hidden md:flex items-center space-x-8">
                {navItems.map((item, index) => (
                  <a
                    key={item.name}
                    href={item.link}
                    className="text-white/80 hover:text-white transition-colors text-lg"
                    data-aos="fade-down"
                    data-aos-delay={index * 100}
                  >
                    {item.name}
                  </a>
                ))}
                
              </div>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-white"
                data-aos="fade-down"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>

            {isMenuOpen && (
              <div className="md:hidden mt-4 py-4 bg-black/90 backdrop-blur-md rounded-lg">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.link}
                    className="block py-3 px-4 text-white/80 hover:text-white hover:bg-white/10"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
                
              </div>
            )}
          </div>
        </nav>

        <section id='home' className="flex-1 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full py-8">
            <div className="text-center">
              <h1 
                className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight"
                data-aos="fade-up"
              >
                Build Your Future
                <span 
                  className="block text-transparent bg-clip-text bg-blue-300 mt-2"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  Home With Us
                </span>
              </h1>

              <p 
                className="text-lg sm:text-xl text-gray-300 mb-6 md:mb-10 max-w-2xl mx-auto px-2"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                We build strong, reliable structures with a commitment to quality and precision.
                Our expertise turns ideas into lasting infrastructure.
              </p>

              <div 
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-6 md:mb-10 px-2"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                 <button
  onClick={() =>
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    })
  }
  className="bg-blue-600 text-white px-6 py-3 rounded-lg
             hover:bg-blue-700 transition"
>
  Contact Us
</button>

                
              </div>

              <div 
                className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full px-2 mx-auto mt-6 md:mt-10"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <div className="text-center p-3 sm:p-4 bg-white/5 backdrop-blur-sm rounded-xl">
                  <div className="text-xl sm:text-2xl font-bold text-white mb-1">1K+</div>
                  <div className="text-xs sm:text-sm text-gray-300">Customers</div>
                </div>
                <div className="text-center p-3 sm:p-4 bg-white/5 backdrop-blur-sm rounded-xl">
                  <div className="text-xl sm:text-2xl font-bold text-white mb-1">99.9%</div>
                  <div className="text-xs sm:text-sm text-gray-300">Uptime</div>
                </div>
                <div className="text-center p-3 sm:p-4 bg-white/5 backdrop-blur-sm rounded-xl">
                  <div className="text-xl sm:text-2xl font-bold text-white mb-1">24/7</div>
                  <div className="text-xs sm:text-sm text-gray-300">Support</div>
                </div>
                <div className="text-center p-3 sm:p-4 bg-white/5 backdrop-blur-sm rounded-xl">
                  <div className="text-xl sm:text-2xl font-bold text-white mb-1">5+</div>
                  <div className="text-xs sm:text-sm text-gray-300">Cities</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Hero;