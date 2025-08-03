import React from "react";
import heroImg from "../assets/woman-dog.png";
import smallImg1 from "../assets/dog-1-new.png";
import smallImg2 from "../assets/dog-2-new.png";
import smallImg3 from "../assets/cat-2.png";
import dogCard from "../assets/three-dog.png";
import logo from "../assets/logo.png";

const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 lg:px-8 py-12 lg:py-20 gap-10">
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            HAPPY PET
          </h1>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-700 max-w-lg mx-auto lg:mx-0">
            Pampered paws <span className="font-bold">Pet Core</span> tailored
            services for your furry family cherished members of the family.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#book"
              className="bg-[#4CAF50] hover:bg-[#3E8E41] text-white px-6 sm:px-8 py-4 sm:py-4 rounded-full font-semibold shadow-lg transition-colors text-sm sm:text-base"
            >
              Shop Now
            </a>
          </div>

          <div className="mt-8 sm:mt-12 flex items-center p-4 max-w-sm mx-auto lg:mx-0">
            <img
              src={dogCard}
              alt="dog"
              className="w-20 h-28 sm:w-28 sm:h-32 rounded-xl object-cover"
            />
            <div className="ml-4">
              <img src={logo} alt="dog" className="w-20 h-auto" />
              <h4 className="text-lg font-semibold text-gray-900">
                How to take care of your pets
              </h4>
              <p className="text-sm sm:text-sm text-gray-600">
                Learn how to take care of your pet with proper guidance
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 relative flex justify-center items-center">
          <div className="absolute w-60 sm:w-72 lg:w-[400px] h-60 sm:h-72 lg:h-[400px] bg-[#FFEB99] rounded-full -z-10 top-6 sm:top-10 right-6 sm:right-10 blur-2xl opacity-50"></div>

          <img
            src={heroImg}
            alt="Woman with dog"
            className="w-64 sm:w-80 lg:w-[450px] z-10 relative"
          />

          <img
            src={smallImg1}
            alt="Pet"
            className="absolute top-4 sm:top-10 -left-4 w-14 sm:w-20 h-14 sm:h-20 rounded-full shadow-lg border-4 border-white"
          />
          <img
            src={smallImg3}
            alt="Pet"
            className="absolute -bottom-8 sm:-bottom-10 -left-6 w-14 sm:w-20 h-14 sm:h-20 rounded-full shadow-lg border-4 border-white"
          />
          <img
            src={smallImg2}
            alt="Pet"
            className="absolute bottom-40 right-0 w-14 sm:w-20 h-14 sm:h-20 rounded-full shadow-lg border-4 border-white"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
