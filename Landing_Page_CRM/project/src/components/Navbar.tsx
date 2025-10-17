import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import logo from "../assets/Leadcrm Logo.png"; 
import loginLogo from "../assets/login.png"; 

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* ===== LOGO SECTION ===== */}
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="LeadCRM Logo"
              className="w-22 h-22 object-contain rounded-lg"
            />
            {/* <span className="text-xl font-bold text-cyan-500">LEADCRM.IO</span> */}
          </div>

          {/* ===== NAV LINKS (Desktop) ===== */}
          <div className="hidden md:flex items-center space-x-8">
            <button className="text-gray-700 hover:text-cyan-500 transition-colors flex items-center gap-1">
              Product <ChevronDown size={16} />
            </button>
            <a
              href="#pricing"
              className="text-gray-700 hover:text-cyan-500 transition-colors"
            >
              Pricing
            </a>
            <button className="text-gray-700 hover:text-cyan-500 transition-colors flex items-center gap-1">
              Resources <ChevronDown size={16} />
            </button>
            <button className="text-gray-700 hover:text-cyan-500 transition-colors flex items-center gap-1">
              Company <ChevronDown size={16} />
            </button>
          </div>

          {/* ===== BUTTONS (Desktop) ===== */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#trial"
              className="px-6 py-2 bg-[#2D96BC] text-white rounded-md hover:bg-cyan-600 hover:shadow-lg transition-all duration-300 font-semibold"
            >
              Get Your Free Account
            </a>
            <a
              href="#login"
              className="flex items-center gap-2 px-6 py-2 border-2 border-cyan-500 text-cyan-500 rounded-md hover:bg-cyan-500 hover:text-white transition-all duration-300 font-semibold"
            >
              <img src={loginLogo} alt="Login" className="w-5 h-5" /> 
              Login
            </a>
          </div>

          {/* ===== MOBILE MENU ICON ===== */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-cyan-500 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* ===== MOBILE MENU ===== */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-3 space-y-3">
            <button className="block w-full text-left text-gray-700 hover:text-cyan-500 transition-colors py-2">
              Product
            </button>
            <a
              href="#pricing"
              className="block text-gray-700 hover:text-cyan-500 transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </a>
            <button className="block w-full text-left text-gray-700 hover:text-cyan-500 transition-colors py-2">
              Resources
            </button>
            <button className="block w-full text-left text-gray-700 hover:text-cyan-500 transition-colors py-2">
              Company
            </button>
            <a
              href="#login"
              className="flex items-center gap-2 px-6 py-2 border-2 border-cyan-500 text-cyan-500 rounded-md    font-semibold"
            >
              <img src={loginLogo} alt="Login" className="w-5 h-5" /> 
              Login
            </a>
            <a
              href="#trial"
              className="block w-full px-6 py-2 bg-cyan-500 text-white rounded-md  font-semibold text-center"
            >
              Get Your Free Account
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
