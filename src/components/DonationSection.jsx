import React, { useState } from "react";
import dogcat from "../assets/dog-cat.png";

const DonationSection = () => {
  const [selectedAmount, setSelectedAmount] = useState("$50");
  const [donationType, setDonationType] = useState("ONE TIME");

  return (
    <section
      className="bg-[#ffeab5] py-16 px-4"
      data-aos="fade-down"
      data-aos-delay="200"
    >
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 text-center lg:text-left">
          <p className="text-green-600 font-semibold text-2xl mb-2">50% OFF</p>
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight text-black mb-4">
            ENHANCE YOUR IMPACT <br className="hidden md:block" /> WITH A
            DONATION
          </h2>
          <p className="text-gray-700 mb-6 max-w-md mx-auto md:mx-0">
            This includes a mix of high-quality commercial pet food and
            occasional treats, supplemented with fresh fruits and vegetables.
          </p>

          <div className="flex gap-3 mb-6 flex-wrap justify-center md:justify-start">
            {["$20", "$30", "$50", "$60"].map((amount) => (
              <button
                key={amount}
                onClick={() => setSelectedAmount(amount)}
                className={`px-6 py-2 rounded-full border text-sm font-medium transition ${
                  selectedAmount === amount
                    ? "bg-green-600 text-white"
                    : "bg-white text-gray-800"
                }`}
              >
                {amount}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-6 mb-6 items-center justify-center md:justify-start text-sm font-medium">
            {["ONE TIME", "MONTHLY"].map((type) => (
              <label
                key={type}
                className={`flex items-center gap-2 cursor-pointer px-4 py-2 rounded-full border transition ${
                  donationType === type
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white text-gray-800 border-gray-300 hover:bg-gray-100"
                }`}
                onClick={() => setDonationType(type)}
              >
                <input
                  type="radio"
                  name="donationType"
                  value={type}
                  checked={donationType === type}
                  onChange={() => setDonationType(type)}
                  className="hidden"
                />
                {type}
              </label>
            ))}
          </div>

          <button className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-full transition">
            SHOP NOW
          </button>
        </div>

        <div className="flex-1 relative flex justify-center">
          <img
            src={dogcat}
            alt="Dog & Cat"
            className="max-w-full w-full sm:w-[80%] md:w-[90%] lg:w-[100%] onject-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default DonationSection;
