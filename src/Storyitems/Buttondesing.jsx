
import React from 'react';
import { TiShoppingCart } from 'react-icons/ti';

const AnimatedBuyButton = () => {
  return (
    <button className="
      group
      relative
      flex items-center
      gap-2
      py-2 px-6
      bg-red-600 hover:bg-red-700
      text-white
      font-bold
      rounded-full
      overflow-hidden
      transition-all duration-300
      ease-in-out
      shadow-md
      hover:shadow-lg
    ">
      {/* Icon with hover animation */}
      <TiShoppingCart className="
        text-2xl
        group-hover:translate-x-1
        group-hover:scale-110
        transition-transform duration-300
        ease-in-out
      " />
      
      {/* Text */}
      <span className="text-sm md:text-base">
        Buy Now
      </span>
      
      {/* An optional pseudo-element for a subtle ripple effect on hover */}
      <span className="
        absolute inset-0
        bg-white
        opacity-0
        group-hover:opacity-10
        transition-opacity duration-300
      "></span>
    </button>
  );
};

export default AnimatedBuyButton;