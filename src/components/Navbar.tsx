import React from "react";
import { useNavigate } from "react-router-dom";
import { Globe } from "lucide-react";

const LOGO_URL =
  "https://d64gsuwffb70l.cloudfront.net/699ddded0329fb3676590f51_1772129833011_1ac1930e.jpg";

const Navbar: React.FC = () => {
  const navigate = useNavigate();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Currencies", path: "/currencies" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img src={LOGO_URL} alt="Logo" className="h-9 object-contain" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2"
              >
                <Globe className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop Right CTA */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => navigate("/signup")}
              className="px-5 py-2.5 bg-gradient-to-r from-tether-500 to-tether-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg transition-all"
            >
              Get Started
            </button>
          </div>

          {/* Mobile CTA */}
          <div className="md:hidden">
            <button
              onClick={() => navigate("/signup")}
              className="px-4 py-2 bg-gradient-to-r from-tether-500 to-tether-600 text-white text-sm font-semibold rounded-xl"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
