import React, { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (href) => {
    setIsMenuOpen(false);
    
    // Add small delay to ensure menu closes first
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start',
          inline: 'nearest'
        });
      }
    }, 100);
  };

  return (
    <nav className="relative z-30 px-6 sm:px-10 py-6 text-white">
      <div className="flex justify-between items-center">
        {/* Brand */}
        <h1 className="text-lg sm:text-xl font-semibold tracking-wide">
          <span className="text-orange-300 uppercase">CODERS</span> CAFE.
        </h1>

        {/* Desktop Menu - Hidden on sm and md screens */}
        <ul className="hidden lg:flex gap-8 items-center font-bold p-4 rounded bg-white/10">
          {menuItems.map((item) => (
            <li key={item.name}>
              <button
                onClick={() => handleLinkClick(item.href)}
                className="hover:text-orange-300 transition-colors duration-300 cursor-pointer px-2 py-1"
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon - Visible only on sm and md screens */}
        <button
          onClick={toggleMenu}
          className="text-2xl sm:text-3xl lg:hidden focus:outline-none hover:text-orange-300 transition-colors z-50"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu Dropdown - Visible only on sm and md screens */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? "max-h-64 opacity-100 mt-4" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-4 p-4 rounded bg-white/20 backdrop-blur-sm">
          {menuItems.map((item) => (
            <li key={item.name}>
              <button
                onClick={() => handleLinkClick(item.href)}
                className="block w-full text-left hover:text-orange-300 transition-colors duration-300 py-2 px-4 rounded hover:bg-white/10"
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;