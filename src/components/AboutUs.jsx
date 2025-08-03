import React from "react";
import dog7 from "../assets/dog-7.png";
import dog3 from "../assets/dog-3-new.png";

const AboutUs = () => {
  return (
    <section className="px-2 sm:px-4 lg:px-6 py-12 overflow-x-hidden">
      <div
        className="max-w-4xl mx-auto relative items-center justify-center"
        data-aos="fade-left"
        data-aos-delay="200"
      >
        <h1 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-left">
          ABOUT US
        </h1>

        <div className="flex flex-col md:flex-row items-start gap-12 lg:gap-16">
          <div className="w-full md:w-1/2">
            <div className="bg-[#ffeab5] p-4 rounded-[30px]">
              <img
                src={dog7}
                alt="Golden Retriever"
                className="w-full rounded-[20px] object-cover"
              />
            </div>
          </div>

          <div className="w-full md:w-1/2 flex flex-col items-start md:px-6 lg:px-12">
            <div className="hidden md:block bg-[#ffeab5] -mt-8 md:-mt-16 p-2 rounded-[20px] max-w-[300px] mb-6">
              <img
                src={dog3}
                alt="Dog"
                className="rounded-[20px] w-full object-cover h-[200px] sm:h-[240px] md:h-[280px] lg:h-[300px] py-4"
              />
            </div>

            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 leading-snug">
              YOUR PUPP'S BEST <br className="hidden lg:block" /> FRIEND
            </h3>

            <p className="text-gray-700 mb-6 max-w-md text-sm sm:text-base">
              Our veterinary care goes beyond just treating and the ailments;
              about preventive care, wellness exams, and compassionate you and
              your pet.
            </p>

            <button className="bg-green-600 hover:bg-green-700 text-white font-medium px-5 sm:px-6 py-2 rounded-full text-sm sm:text-base">
              SHOP NOW
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
