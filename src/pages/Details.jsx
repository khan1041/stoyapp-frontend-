

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { freeStory } from "../FreeStory/FreeStory";
import axios from "axios";
import { useUser } from "../context/userContext";
import { TiShoppingCart } from "react-icons/ti";
import AnimatedBuyButton from "../Storyitems/Buttondesing";


function Details() {
  const { id } = useParams();
  const {user}=useUser()


 const [singalePost,setSingalePost] = useState()
  //datafetch for axios
 const singaledataFetch = async () => {
  try {
    const { data } = await axios.get(`https://stoyapp-backend-1.onrender.com/api/story/story/${id}`,{
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`
      }
    });
    // If your backend returns { stories: [...] }
    setSingalePost(data.
story
);
  } catch (error) {
    console.log(error);
  }
};
console.log(singalePost);


const handleBuyStory = async () => {
    try {
      const response = await fetch(`https://stoyapp-backend-1.onrender.com/api/story/create-checkout-session/${id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Assuming you have an authentication token
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await response.json();

      if (response.ok) {
        window.location.href = data.url;
      } else {
        alert(data.error || 'Could not start checkout.');
      }
    } catch (error) {
      console.error('Network error:', error);
      alert('Network error. Check your connection.');
    }
  };



useEffect(()=>{
  singaledataFetch();
},[id])
   console.log(singalePost?._id)
   const baying=singalePost?.baying?.includes(user?._id) || false
   console.log(baying)

  return (
    <div>

  {baying?<div className="max-w-2xl mx-auto  p-8 bg-white rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold mb-4">{singalePost?.title}</h2>
        <div className="mt-16">
          <img src={singalePost?.images} alt={singalePost?.title} className="w-full h-64 object-cover mb-4" />
        </div>
       {baying? <p className="text-gray-700 mb-6">{singalePost?.content}</p>: <p>Buy the story and read and enjoy</p>}
      </div>
:  <div className="relative w-full min-h-screen flex items-center justify-center p-4">
  {/* Background image with a slight overlay */}
  <div className="absolute inset-0 bg-cover bg-center">
    <div className="absolute inset-0 bg-black opacity-60"></div>
  </div>

  {/* Main content container with a frosted glass effect */}
  <div className="relative z-10 w-full max-w-lg p-8 rounded-2xl shadow-2xl backdrop-filter backdrop-blur-md bg-white bg-opacity-10 text-white border border-white border-opacity-30">
    <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-4 leading-tight text-black">
      Unlock the Full Story
    </h1>
     
     <div className=" w-full h-24">
        <img src={singalePost?.images} alt="" srcset="" />
     </div>
   

    {/* Price and CTA button */}
    <div className="flex flex-col items-center space-y-4">
      <div className="flex items-end justify-center">
        <span className="text-5xl md:text-6xl font-extrabold text-green-400">$</span>
        <span className="text-7xl md:text-8xl font-extrabold text-amber-200">{singalePost?.price}</span>
      </div>

      <button
        onClick={handleBuyStory}
        className="w-full py-4 px-6 rounded-full text-lg font-bold transition-transform transform hover:scale-105 shadow-lg bg-yellow-500 text-black"
      >
        Buy Now
      </button>
    </div>

    {/* Value proposition list */}
    <div className="mt-8 text-center text-sm font-light">
      <p className="mb-2">What you'll get:</p>
      <ul className="space-y-2">
        <li className="flex items-center justify-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span className="text-white text-opacity-80">Full, Uninterrupted Access</span>
        </li>
        <li className="flex items-center justify-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span className="text-white text-opacity-80">Exclusive Content</span>
        </li>
      </ul>
    </div>
  </div>
</div>
       }  
    </div>
  );
}

export default Details;