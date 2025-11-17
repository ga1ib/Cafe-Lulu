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

  return (
    <nav className="relative z-30 px-10 py-6 text-white">
      <div className="flex justify-between items-center">
        {/* Brand */}
        <h1 className="text-xl  font-semibold tracking-wide">
          <span className="text-orange-300 uppercase">Drained</span> CAFE.
        </h1>

        {/* Desktop Menu - Hidden on sm and md screens */}
        <ul className="hidden lg:flex gap-12 items-center font-bold p-4 rounded-4xl bg-white/10">
          {menuItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="hover:text-orange-300 transition-colors duration-300"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon - Visible only on sm and md screens */}
        <button
          onClick={toggleMenu}
          className="text-3xl lg:hidden focus:outline-none hover:text-orange-300 transition-colors"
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
        <ul className="flex flex-col gap-4 p-2 font-bold rounded-2xl bg-white/10">
          {menuItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block hover:text-orange-300 transition-colors duration-300"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
