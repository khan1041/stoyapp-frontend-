
import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import HeroSection from './pages/HeroSection'
import Footer from './pages/Footer'
import FreeRead from './pages/FreeRead'
import {BrowserRouter, Route, Routes, useLocation} from 'react-router-dom'
import Navber from './pages/Navber'

import Details from './pages/Details'
import Registration from './pages/Registration'
import Login from './pages/Login'
import Stories from './Storyitems/Stories'
import Success from './pages/Success'
import Cancale from './pages/Cancale'
import Profile from './pages/Profile'
import Home from './pages/Home'
import { useUser } from './context/userContext'
import FreeView from './FreeStory/FreeView'
import SuccessPage from './pages/SuccessPage'
function App() {
const {user}=useUser()
const WelcomeScreen = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-br from-pink-500 to-indigo-600 text-white p-8">
      <h1 className="text-6xl font-extrabold tracking-tight mb-4 animate-fadeIn">
        Welcome to Our Page!
      </h1>
      <p className="text-xl font-light opacity-90 mb-12 animate-slideUp">
        Preparing your experience...
      </p>
      
      {/* Simple Loading Dots Animation */}
      <div className="flex space-x-3">
        <div className="w-4 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-4 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-4 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
      </div>

      {/* Adding custom keyframes using inline style tag for a self-contained file */}
      <style>{`
        /* Custom Keyframes for the Welcome Animation */
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% {
            transform: translateY(-25%);
            animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
          }
          50% {
            transform: none;
            animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
          }
        }

        .animate-fadeIn {
            animation: fadeIn 1s ease-out forwards;
        }
        .animate-slideUp {
            animation: slideUp 1s ease-out 0.5s forwards;
            opacity: 0;
        }
        .animate-bounce {
            animation: bounce 1s infinite;
        }
      `}</style>
    </div>
  );
};


 const [showWelcome, setShowWelcome] = useState(true);

  // 2. useEffect with setTimeout for conditional rendering
  useEffect(() => {
    const timer = setTimeout(() => {
      // Hide the welcome screen after 2.5 seconds
      setShowWelcome(false);
    }, 2000); 

    // Cleanup function to clear the timeout
    return () => clearTimeout(timer);
  }, []); 


  const location = useLocation();
  const hideNavbarPaths = ['/login', '/register','/success'];
  const shouldShowNavbar = !hideNavbarPaths.includes(location.pathname);
  
    if (showWelcome) {
    return <WelcomeScreen />;
  }

 const {isAuth}=useUser()
 console.log(isAuth)
  return (
    <>
   <div>
   <div>
          {shouldShowNavbar && <Navber />}
    </div>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/register" element={<Registration />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/stories" element={<Stories/>} />
        <Route path="/success" element={<SuccessPage/>} />
        <Route path="/cancel" element={<Cancale/>} />
        <Route path="/profile" element={<Profile/>} />
        <Route path="/free/:id" element={<FreeView/>} />
      </Routes>
      {shouldShowNavbar&&<Footer />}
      </div>
    </>
  )
}
export default App
