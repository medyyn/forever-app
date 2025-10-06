import React from "react";
import { assets } from "../../assets/assets";

const Hero = () => {
  return (
    <div className="flex flex-col sm:flex-row border rounded-2xl border-gray-300 shadow-md overflow-hidden">
      {/* Hero Left Side */}
      <div className="w-full sm:w-1/2 flex items-center justify-center py-10 sm:p-0 bg-white">
        <div className="text-[#414141] space-y-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-[2px] md:w-11 bg-[#414141]"></div>
            <p className="font-medium text-sm text-gray-600">OUR BESTSELLERS</p>
          </div>
          <h1 className="prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed">
            Latest Arrivals
          </h1>
          <div className="flex items-center gap-2 group cursor-pointer transition-all duration-300 hover:gap-3">
            <p className="font-semibold text-sm md:text-base text-[#414141] group-hover:text-gray-700 transition-colors duration-300">
              SHOP NOW
            </p>
            <div className="w-8 md:w-11 h-[1px] bg-[#414141] group-hover:bg-gray-700 transition-colors duration-300"></div>
          </div>
        </div>
      </div>

      {/* Hero Right Side */}
      <div className="w-full sm:w-1/2">
        <img
          src={assets.hero_img}
          alt="Hero"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Hero;
