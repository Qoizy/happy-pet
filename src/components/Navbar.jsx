import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropDown, setActiveDropDown] = useState(null);

  const toggleMenu = () => setIsOpen(!isOpen);

  const toggleDropDown = (menu) => {
    setActiveDropDown((prev) => (prev === menu ? null : menu));
  };

  const menuItems = {
    product: [
      { label: "Dog Food", href: "#dogs" },
      { label: "Cat Food", href: "#cats" },
      { label: "Pet Toys", href: "#toys" },
    ],
    sale: [
      { label: "Discount Offers", href: "#discounts" },
      { label: "Bundle Deals", href: "#bundles" },
      { label: "Loyalty Program", href: "#loyalty" },
    ],
    service: [
      { label: "Grooming", href: "#grooming" },
      { label: "Vet Checkups", href: "#vet" },
      { label: "Training", href: "#training" },
    ],
    contact: [
      { label: "Contact Form", href: "#form" },
      { label: "Our Location", href: "#location" },
      { label: "FAQ", href: "#faq" },
    ],
  };
  return (
    <header className="w-full backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <nav className="max-w-[1200px] mx-auto flex items-center justify-between px-4 lg:px-6 py-4">
        <div className="flex items-center">
          <img src={logo} alt="Happy Pet" className="w-[50px]" />
        </div>

        <ul className="hidden lg:flex items-center gap-10 text-[#111] font-medium text-base relative">
          {Object.entries(menuItems).map(([key, links]) => (
            <li key={key} className="relative group">
              <button className="hover:text-[#3E8E41] transition-colors flex items-center gap-1">
                {key === "product" && "Our Product ▾"}
                {key === "sale" && "Sale & Offer ▾"}
                {key === "service" && "Our Universe ▾"}
                {key === "contact" && "Demo ▾"}
              </button>
              <ul className="absolute left-0 top-full mt-1 hidden group-hover:block bg-white rounded-lg shadow-lg w-48 overflow0=-hidden">
                {links.map((link) => (
                  <li key={link.label} className="px-5 py-3 hover:bg-gray-100">
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href="#book"
            className="bg-[#4CAF50] text-white px-6 py-3 rounded-full font-semibold shadow-sm hover:bg-[#3E8E41] transition-colors"
          >
            Book Now
          </a>
        </div>

        <button
          onClick={toggleMenu}
          className="lg:hidden text-2xl text-gray-800"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg lg:hidden">
            <ul className="flex flex-col items-center gap-6 py-6 font-medium text-lg">
              {Object.entries(menuItems).map(([key, links]) => (
                <li key={key} className="w-full text-center">
                  <button
                    onClick={() => toggleDropDown(key)}
                    className="flex items-center justify-center gap-1 w-full"
                  >
                    {key === "product" && "Our Product ▾"}
                    {key === "sale" && "Sale & Offer ▾"}
                    {key === "service" && "Our Universe ▾"}
                    {key === "contact" && "Demo ▾"}
                  </button>
                  {activeDropDown === key && (
                    <ul className="mt-3 bg-gray-50 rounded-md text-base shadow-inner">
                      {links.map((link) => (
                        <li
                          key={link.label}
                          className="px-4 py-3 hover:bg-gray-100"
                        >
                          <a href={link.label}>{link.label}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <a
                  href="#book"
                  className="bg-[#4CAF50] text-white px-6 py-3 rounded-full font-semibold shadow-sm hover:bg-[#3E8E41] transition-colors"
                  onClick={toggleMenu}
                >
                  Book Now
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
