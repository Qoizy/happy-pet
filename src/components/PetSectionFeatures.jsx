import React from "react";
import dog1 from "../assets/dog-1-new.png";
import dog2 from "../assets/dog-2-new.png";
import dog3 from "../assets/dog-3-new.png";
import cat1 from "../assets/cat-1-new.png";

const PetSectionFeatures = () => {
  return (
    <div className="pt-4 pb-12">
      <div
        className="bg-black flex flex-col md:flex-row justify-center mt-12 rounded-tl-[30px] rounded-tr-[30px] max-w-5xl mx-auto mb-12 shadow-lg relative"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div className="text-white py-8 px-6 items-center justify-center flex flex-col flex-1">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            Pet's
            <img
              src={dog1}
              alt="Superdog"
              className="w-10 object-contain mx-auto"
            />
          </h3>
          <p className="mt-2 text-sm opacity-70">
            Let us know what we can do for your Pet.
          </p>
        </div>

        <div className="hidden md:block flex justify-center w-[1px] h-12 bg-white border self-center"></div>

        <div className="text-white py-8 px-6 flex flex-col items-center flex-1">
          <img
            src={dog2}
            alt="Superdog"
            className="w-20 h-20 object-contain mx-auto"
          />
          <h4 className="text-center mt-4 font-semibold">Superdog</h4>
          <p className="text-center text-sm mt-1 hover:underline cursor-pointer">
            Learn more »
          </p>
        </div>

        <div className="bg-[#ffae00] text-white py-10 px-6 flex flex-col rounded-tl-[30px] rounded-tr-[30px] items-center flex-1 relative -mt-7 z-30">
          <img
            src={dog3}
            alt="Dog"
            className="w-20 h-20 object-contain mx-auto"
          />
          <h4 className="font-semibold mt-4">Feed with love</h4>
          <p className="text-sm mt-1">
            Feed your pet with love and cheer them up using toys.
          </p>

          <div className="absolute -top-1 right-0 w-20 h-20 bg-yellow-200 rounded-full opacity-40"></div>
        </div>

        <div className="text-white py-8 px-6 flex flex-col items-center flex-1">
          <div className="bg-green-500 text-white w-20 h-20 flex flex-col items-center justify-center rounded-full font-bold">
            <h3 className="text-xl font-normal">
              55+ <br /> <span className="text-sm">Stories</span>
            </h3>
          </div>
          <h4 className="text-center mt-4 font-semibold">Pet stories</h4>
          <p className="text-center text-sm mt-1 hover:underline cursor-pointer">
            Learn more »
          </p>
        </div>
      </div>

      <div
        className="max-w-5xl mx-auto mt-8 h-[300px] md:h-[200px] rounded-[30px] p-6 flex flex-col md:flex-row items-center justify-between shadow-lg border-2 border-gray-300 gap-1"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <div className="flex items-center gap-4">
          <button className="bg-white border border-gray-300 rounded-full px-2 lg:px-4 py-2 lg:py-2 flex items-center gap-2 text-sm font-medium hover:bg-gray-100">
            Book a Schedule
            <img src={dog1} alt="Dog icon" className="w-5 h-5" />
          </button>
        </div>

        <div className="hidden md:block w-[1px] h-full bg-gray-300"></div>

        <p className="text-center text-gray-900 font-bold text-sm md:text-base max-w-sm">
          Our mission at Pet Care Oasis is simple: to provide a sanctuary of
          love, care, and expertise for every furry, feathered.
        </p>

        <div className="hidden md:block w-[1px] h-full bg-gray-300"></div>

        <div className="flex -space-x-4">
          <img src={dog1} alt="dog1" className="w-20 h-20 rounded-full" />
          <img src={cat1} alt="cat1" className="w-20 h-20 rounded-full" />
          <img src={dog2} alt="dog2" className="w-20 h-20 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default PetSectionFeatures;
