import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import dog6 from "../assets/dog-6-new.png";

const CareAboutPet = () => {
  return (
    <section
      className="py-4 sm:py-6 px-4 sm:px-6 lg:px-8"
      data-aos="fade-right"
      data-aos-delay="200"
    >
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold uppercase">
          What Makes Us Care About Pet?
        </h2>
      </div>
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div className="grid px-8 justify-center">
          <img
            src={dog6}
            alt="Dog"
            className="max-w-full h-auto object-contain"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-8 lg:p-16">
          <div>
            <h3 className="text-3xl font-semibold uppercase">
              Cats and Dogs Are Adoption
            </h3>
            <p className="text-gray-600 mt-3 max-w-lg">
              This includes a mix of high quality commercial pet food and
              occasional treats, supplemented with fresh fruits and vegetables.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {[
              { number: "5768", label: "Rescued" },
              { number: "372", label: "Adopted" },
              { number: "2587", label: "Review" },
            ].map((stat, index) => (
              <div
                key={index}
                className="flex items-center justify-between border rounded-3xl px-6 py-6 bg-white shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`flex justify-center border-4 items-center w-10 h-10 rounded-full ${
                      index === 1
                        ? "bg-green-500 border-green-500"
                        : "bg-[#f5f5f5] border-gray-200"
                    }`}
                  >
                    <FaArrowLeft
                      className={`text-sm ${
                        index === 1 ? "text-white" : "text-gray-600"
                      }`}
                    />
                  </span>
                  <span className="font-bold text-lg">{stat.number}</span>
                </div>
                <span className="uppercase text-gray-700 font-semibold">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareAboutPet;
