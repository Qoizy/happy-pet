import React, { useState } from "react";
import {
  FaStar,
  FaDog,
  FaPaw,
  FaDove,
  FaFish,
  FaCat,
  FaShoppingBag,
} from "react-icons/fa";
import { products } from "../assets/products";

const categories = ["All", "Dog", "Cat", "Bird", "Fish"];

const catIcons = {
  Dog: FaDog,
  Cat: FaCat,
  All: FaPaw,
  Bird: FaDove,
  Fish: FaFish,
};

const FoodProduct = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl uppercase font-bold text-gray-900">
            Top Categories & Food Products
          </h2>

          <p className="text-gray-600 max-w-2xl text-sm sm:text-base">
            Our veterinary care goes beyond just treating ailments; it's about
            preventive care, wellness exams, and compassionate support for both
            you and your pet.
          </p>
        </div>

        <div className="flex justify-center gap-3 sm:gap-4 mt-8 flex-wrap">
          {categories.map((cat) => {
            const Icon = catIcons[cat];
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2 rounded-full border font-medium transition-colors duration-300 text-sm sm:text-base ${
                  activeCategory === cat
                    ? "bg-black text-white border-black"
                    : "bg-white text-gray-700 border-gray-700 hover:bg-gray-100"
                }`}
              >
                {Icon && <Icon className="text-sm sm:text-base" />}
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-12 flex gap-4 overflow-x-auto snap-x snap-mandatory sm:hidden pb-4 -mx-4 px-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="flex-none w-64 snap-center flex flex-col"
            >
              <div className="bg-[#f5d7b6] rounded-2xl p-6 flex justify-center items-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-48 object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>

              <div className="mt-4 px-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-base uppercase">
                    {product.name}
                  </h3>
                  <div className="flex items-center mt-1 gap-2">
                    <p className="text-gray-600 font-bold text-sm">
                      ${product.price.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`${
                            i < product.rating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <span className="flex justify-center items-center w-9 h-9 bg-gray-100 rounded-full shadow-sm cursor-pointer hover:bg-gray-200 transition">
                  <FaShoppingBag className="text-gray-600 text-xs" />
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden sm:grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-12">
          {filteredProducts.map((product) => (
            <div key={product.id} className="flex flex-col">
              <div className="bg-[#f5d7b6] rounded-2xl p-6 flex justify-center items-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-56 md:h-64 object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>

              <div className="mt-4 px-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-lg uppercase">
                    {product.name}
                  </h3>
                  <div className="flex items-center mt-1 gap-2">
                    <p className="text-gray-600 font-bold">
                      ${product.price.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`${
                            i < product.rating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <span className="flex justify-center items-center w-10 h-10 bg-gray-100 rounded-full shadow-sm cursor-pointer hover:bg-gray-200 transition">
                  <FaShoppingBag className="text-gray-600 text-sm" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodProduct;
