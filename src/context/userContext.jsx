


// src/context/UserContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// API base URL
const API_URL = "https://stoyapp-backend-1.onrender.com";

// Create context
const UserContext = createContext();

// Provider component
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Unified data fetching function
  const fetchUserDataAndStories = async () => {
    const token = localStorage.getItem("token");
    setLoading(true);
    if (token) {
      try {
        // Fetch user profile
        const userRes = await axios.get(`${API_URL}/api/user/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(userRes.data.user);
        setIsAuth(true); // Set authentication status

        // Fetch stories
        const storiesRes = await axios.get(`${API_URL}/api/story/all`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPosts(storiesRes.data.stories || []);

      } catch (error) {
        console.error("Authentication failed or data not found:", error);
        localStorage.removeItem("token");
        setUser(null);
        setIsAuth(false);
      }
    } else {
        setIsAuth(false);
    }
    setLoading(false);
  };

  // Call the fetch function on initial mount
  useEffect(() => {
    fetchUserDataAndStories();
  }, []);

  // Login API
  const login = async (formData) => {
    try {
      const res = await axios.post(`${API_URL}/api/user/login`, formData);
      localStorage.setItem("token", res.data.token);
      
      // Call the data fetching function immediately after login
      await fetchUserDataAndStories(); 

      navigate("/");
      return res.data;
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  // Register API
  const register = async (formData) => {
    try {
      const res = await axios.post(`${API_URL}/api/user/register`, formData);
      localStorage.setItem("token", res.data.token);

      // Call the data fetching function after registration
      await fetchUserDataAndStories(); 

      navigate("/login");
      return res.data;
    } catch (error) {
      console.error("Registration failed:", error);
      throw error;
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setPosts([]);
    setIsAuth(false); // Clear authentication status
    navigate("/login");
  };

  const value = {
    user,
    posts,
    loading,
    isAuth,
    login,
    logout,
    register,
    fetchUserDataAndStories // Expose this function for manual refresh if needed
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

// Custom hook for easy access
export const useUser = () => useContext(UserContext);