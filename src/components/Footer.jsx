import React from "react";
import { FaInstagram, FaBehance, FaLinkedin, FaDribbble } from "react-icons/fa";
import logo from "../assets/logo.png";
import dog4 from "../assets/dog-4-new.png";

const Footer = () => {
  return (
    <footer className="relative bg-black text-white pt-10 pb-32 min-h-[600px] overflow-hidden rounded-t-[40px]">
      <div className="max-w-[1200px] mx-auto relative z-20 flex flex-col gap-10">
        <div className="flex flex-col lg:flex-row items-center justify-between px-3 gap-6">
          <img src={logo} alt="Logo" className="w-20 h-14" />

          <div className="flex flex-wrap items-center justify-center gap-3">
            {[FaInstagram, FaBehance, FaDribbble, FaLinkedin].map(
              (Icon, index) => (
                <span
                  key={index}
                  className="flex justify-center items-center w-10 h-10 rounded-full border border-gray-500 hover:border-white transition"
                >
                  <Icon className="text-gray-400 hover:text-white transition" />
                </span>
              )
            )}
            
              {["Our Product", "Sale & Offer", "Demo"].map((btn, i) => (
                <button
                  key={i}
                  className="px-5 py-2 rounded-full border border-gray-500 hover:border-white hover:text-white text-gray-400 transition"
                >
                  {btn}
                </button>
              ))}
            
          </div>
        </div>

        <div className="flex flex-col lg:flex-row md:flex-row px-3 md:px-4 items-center justify-between text-gray-400 text-sm sm:text-base gap-3">
          <p className="">© PETCARE. ALL RIGHTS RESERVED</p>
          <p className="">T. +25 4228-684-22</p>
          <p className="">DEVELOP BY QOIZY</p>
        </div>
      </div>

      <div className="">
        <div className="absolute bottom-[50px] left-0 right-0 flex justify-center text-[120px] sm:text-[150px] md:text-[180px] font-bold text-white opacity-10 tracking-wide z-0">
          HAPPY <span className="text-white ml-4">PET</span>
        </div>

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 pointer-event-none">
          <img
            src={dog4}
            alt="Dog"
            className="w-[280px] sm:w-[350px] md:w-[420px] max-w-full object-contain"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
