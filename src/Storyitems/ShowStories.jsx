






import axios from 'axios'
import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { useUser } from '../context/userContext'
import AnimatedBuyButton from './Buttondesing'

function ShowStories({product}) {
  
  const {user}=useUser()
const baying=product?.baying?.includes(user?._id) || false
console.log(baying)
const {isAuth}=useUser()
console.log(isAuth)


  const { id: storyId } = useParams();

  const handleBuyStory = async () => {
    try {
      const response = await fetch(`https://stoyapp-backend-1.onrender.com/api/story/create-checkout-session/${storyId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization':`Bearer ${localStorage.getItem('token')}`
          // Include your authentication token here if needed

        },
      });
      const data = await response.json();

      if (response.ok) {
        // Redirect the user to the Stripe checkout page
        window.location.href = data.url;
      } else {
        console.error('Error creating checkout session:', data.error);
        alert('Could not start checkout. Please try again.');
      }
    } catch (error) {
      console.error('Network error:', error);
      alert('Network error. Check your connection.');
    }
  };


  return (
    <div>
   <div>
  {product.name?<div className="mt-14 max-w-sm mx-auto bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-105 transition duration-300 ">
              <h2 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h2>

      <div className="relative ">
        <img className="w-full h-48 object-cover" src={product.images} alt={product.name} />
      </div>
      <div className="p-6">
        <p>{product.content.slice(0, 50) + (product.content.length > 180 ? "..." : "")}</p>
        <div className="flex justify-between items-center mt-4">
   
          <p className="text-xl font-semibold text-gray-700 ">${product.price}</p>      

   {baying? <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full transition duration-300'><Link to={`/details/${product._id}`}>Read...</Link></button>: <button className=''><Link to={`/details/${product._id}`}><AnimatedBuyButton/></Link></button>  }
      
        </div>
      </div>
      </div>:"loading"}
      </div>
      </div>
  )
      
}

export default ShowStories
