


import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useUser } from "../context/userContext";

const Navber = () => {
  const [open, setOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
const token=localStorage.getItem("token")?true:false
   console.log(token)
const {user}=useUser()
const {logout}=useUser()
  return (
    <>
      <nav className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 shadow-lg fixed w-full z-10">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-2xl font-extrabold text-white tracking-wide">📚</span>
            <span className="text-xl font-bold text-white tracking-wide">StoryApp</span>
          </div>
          {/* Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setOpen(!open)}
              className="text-white focus:outline-none"
            >
              <svg
                className="h-7 w-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {open ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
          {/* Links */}
          <div className={`flex-col md:flex-row md:flex md:items-center absolute md:static top-16 left-0 w-full md:w-auto bg-white md:bg-transparent transition-all duration-300 ${open ? "flex" : "hidden"}`}>
            <Link to="/" className="block px-4 py-2 md:mx-2 md:py-0 text-gray-700 font-semibold hover:bg-purple-200 hover:text-purple-700 rounded-lg transition duration-200 flex items-center gap-2">
              <span className="text-lg">🏠</span> Home
            </Link>
            <Link to="/stories" className="block px-4 py-2 md:mx-2 md:py-0 text-gray-700 font-semibold hover:bg-pink-200 hover:text-pink-700 rounded-lg transition duration-200 flex items-center gap-2">
              <span className="text-lg">📖</span> Stories
            </Link>
          {token ? (
  <Link
    to={`/profile`}
    className="block px-4 py-2 md:mx-2 md:py-0 text-gray-700 font-semibold hover:bg-red-200 hover:text-red-700 rounded-lg transition duration-200 flex items-center gap-2 focus:outline-none"
    onClick={() => setShowProfile(true)}
  >
    {user?.role === "admin" ? (
      <>
        <span className="text-lg">👤</span>Dashbord
      </>
    ) : (
      <>
        <span className="text-lg">👤</span>Profile
      </>
    )}
  </Link>
) : null}
           {token? <Link to="/login" className="block px-4 py-2 md:mx-2 md:py-0 text-gray-700 font-semibold hover:bg-purple-100 hover:text-purple-700 rounded-lg transition duration-200 flex items-center gap-2">
              <span className="text-lg" onClick={logout}>🔑<span>Logout </span></span> 
            </Link>:

          <Link to="/login" className="block px-4 py-2 md:mx-2 md:py-0 text-gray-700 font-semibold hover:bg-purple-100 hover:text-purple-700 rounded-lg transition duration-200 flex items-center gap-2">
              <span className="text-lg">🔑</span> Login
            </Link>
           }

          </div>
        </div>
      </nav>
=    
    </>
  );
};

export default Navber;