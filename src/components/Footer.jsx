import React from "react";
import footerImage from "../assets/footer.png";

export default function Footer() {
  return (
    <footer
      className="relative bg-center bg-cover text-white"
      style={{ backgroundImage: `url(${footerImage})` }}
    > 
      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-950/80" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Balaji Construction</h3>
            <p className="text-gray-300 leading-relaxed">
              Building reliable, high-quality construction solutions you can trust.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-white cursor-pointer transition-colors">Home</li>
              <li className="hover:text-white cursor-pointer transition-colors">About</li>
              <li className="hover:text-white cursor-pointer transition-colors">Services</li>
              <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-white transition-colors">Residential & Commercial Construction</li>
              <li className="hover:text-white transition-colors">Project Management & Supervision</li>
              <li className="hover:text-white transition-colors">Architecture & Planning Services</li>
              <li className="hover:text-white transition-colors">Renovation & Maintenance Work</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-white transition-colors">Email: contact@balajiconstruction.org</li>
              <li className="hover:text-white transition-colors">Phone: 9310022007</li>
              <li className="hover:text-white transition-colors">Address: Greater Noida,</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/20 mt-16 pt-6 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} Balaji Construction. All rights reserved.
        </div>
      </div>
    </footer>
  );
}