
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Success() {
  const navigate = useNavigate();

  const handleNavigateHome = () => {
    navigate('/');
  };

  const handleNavigateProfile = () => {
    navigate('/profile');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-lg w-full text-center transform transition-all duration-300 hover:scale-105">
        <svg
          className="w-20 h-20 text-green-500 mx-auto mb-4 animate-bounce"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          ></path>
        </svg>

        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">Success!</h1>
        <p className="text-lg text-gray-600 mb-6">
          Your payment was successful and your purchase is complete.
        </p>

        <div className="space-y-4">
          <button
            onClick={handleNavigateProfile}
            className="w-full px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition duration-300 ease-in-out transform hover:-translate-y-1"
          >
            Go to Your Profile
          </button>
          <button
            onClick={handleNavigateHome}
            className="w-full px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-300 transition duration-300 ease-in-out transform hover:-translate-y-1"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    </div>
  );
}

export default Success;

