// src/components/Hero.jsx

import React from 'react';
import logo from '../assets/logo.png'; // Adjust the path if your logo is elsewhere

const Hero = () => {
  return (
    <div className=" flex items-center justify-center  px-4">
      <div className="flex flex-col md:flex-row items-center gap-6 bg-white  p-6 w-full max-w-4xl">
        {/* Left: Logo */}
        <div className="w-24 h-24 md:w-32 md:h-32">
          <img
            src={logo}
            alt="Logo"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Right: Heading Text */}
        <div className="text-center md:text-left">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-semibold text-gray-800">
            Shree Mandar Jain Community Member Detail Form
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Hero;
