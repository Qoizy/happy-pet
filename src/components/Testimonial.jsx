import React from "react";
import { motion } from "framer-motion";
import testimonial from "../assets/testimonial";

const Testimonial = () => {
  const statAnimate = {
    hidden: (direction) => ({
      opacity: 0,
      x: direction === "left" ? -50 : "right" ? 50 : 0,
      y: direction === "center" ? 50 : 0,
    }),
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const cardAnimate = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.5, duration: 0.6, ease: "easeOut" },
    }),
  };
  return (
    <section className="py-20 px-4 sm:px-6 overflow-x-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex flex-col sm:grid sm:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {[
            { value: "150k$", label: "Nutritional Complete", dir: "left" },
            { value: "+ 15", label: "Product Sale", dir: "center" },
            { value: "99%", label: "Client Satisfaction", dir: "right" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              className="shadow rounded-[20px] px-6 sm:px-8 py-8 sm:py-12 border-2 flex flex-col items-center text-center"
              custom={stat.dir}
              variants={statAnimate}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
            >
              <h3 className="text-2xl sm:text-3xl font-bold">{stat.value}</h3>
              <p className="text-gray-600 mt-2 text-sm sm:text-base">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
          OUR CLIENT SAYING
        </h2>
        <p className="text-gray-600 mb-8 max-w-xl mx-auto text-sm sm:text-base">
          What they are saying about preventive care, wellness exams, and
          compassionate you and your pet.
        </p>
        <button className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2 rounded-full mb-12 sm:mb-16 text-sm sm:text-base">
          LEARN MORE
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {testimonial.map((test, index) => (
            <motion.div
              key={index}
              className="p-5 sm:p-6 rounded-[20px] shadow-md text-left border-2 max-w-full"
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              variants={cardAnimate}
            >
              <div className="text-green-600 text-4xl sm:text-5xl">“</div>
              <p className="text-gray-700 mb-6 text-sm">{test.quote}</p>
              <div className="flex items-center gap-3 sm:gap-4">
                <img
                  src={test.image}
                  alt={test.name}
                  className="w-10 sm:w-12 h-10 sm:h-12 rounded-full object-cover max-w-full shrink-0"
                />

                <div>
                  <p className="font-bold text-xs sm:text-sm">{test.name}</p>
                  <p className="text-[10px] sm:text-xs text-gray-500">
                    {test.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
