

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import AppGrow from './AppuserGrow';
import StoryGrow from './StoryGrow';

// CRITICAL FIX: MOCK useUser hook implementation for single-file compilation.
// This resolves the "Could not resolve" error by removing the external dependency.
const useUser = () => {
    // We rely solely on the token in localStorage for basic authentication checks
    const token = localStorage.getItem('token');
    
    // Return a mock profile object if a token exists.
    const mockProfile = token ? { 
        _id: 'mock_user_id', 
        username: 'Admin User',
    } : null;

    return { profile: mockProfile };
};
// END MOCK IMPLEMENTATION

// IMPORTANT: Ensure the URL matches your server endpoint for fetching *authored* stories
const API_URL = 'http://localhost:3000/api/story/mystories';

// Custom Card Component for better separation and styling
const StoryPostCard = ({ story }) => {
    // Fallback image URL if the image property is missing or fails to load
    const fallbackImage = 'https://placehold.co/400x200/4F46E5/ffffff?text=No+Image';

    return (
        <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden transform hover:scale-[1.02] border border-gray-100">
            {/* Image Section */}
            <div className="h-48 overflow-hidden">
                <img 
                    className="w-full h-full object-cover transition duration-300 group-hover:opacity-90" 
                    src={story.images || fallbackImage} 
                    alt={story.name || 'Story cover image'} 
                    onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage; }}
                />
            </div>

            {/* Content Section */}
            <div className="p-6">
                <h3 className="text-2xl font-extrabold text-gray-900 mb-2 truncate" title={story.name}>
                    {story.name}
                </h3>
                
                <p className="text-sm font-medium text-indigo-600 mb-3">
                    Price: <span className="text-lg font-bold">${story.price || '0.00'}</span>
                </p>

                <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                    {story.content}
                </p>

                {/* Author Info (using the populated data) */}
                {story.author && (
                    <div className="text-xs text-gray-500 mb-4 border-t pt-3">
                        Author: <span className="font-semibold text-gray-700">{story.author.username || story.author.email || 'Unknown'}</span>
                    </div>
                )}

                {/* Actions */}
                <div className="flex justify-end space-x-3">
                  
                    <Link 
                        to={`/details/${story._id}`} 
                        className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-full hover:bg-indigo-700 transition"
                    >
                        View
                    </Link>
                </div>
            </div>
        </div>
    );
};


function AdminPosts() {
    // Calling the local mock function
    const { profile } = useUser() || {};
    
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const isAuthenticated = !!localStorage.getItem('token');
    
    useEffect(() => {
        const token = localStorage.getItem('token');
        
        if (!isAuthenticated) {
            setError("Authentication token not found. Please log in.");
            setLoading(false);
            return;
        }

        const fetchStories = async () => {
            try {
                const response = await axios.get(API_URL, {
                    headers: {
                        'Authorization': `Bearer ${token}` 
                    }
                });

                if (response.status === 200) {
                    setStories(response.data.stories);
                    setError(null);
                } else {
                    setError(response.data.message || 'Failed to load stories with status: ' + response.status);
                }
                
            } catch (err) {
                console.error("Fetch error:", err.response ? err.response.data : err.message);
                // 401 Unauthorized is a common error here if the token is expired/invalid
                setError(err.response?.data?.message || 'Error fetching data. Check server connection or login status.');
            } finally {
                setLoading(false);
            }
        };

        fetchStories();
    }, [isAuthenticated]); // Rerun if auth status changes

    
    // --- Rendering UI States ---

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="flex flex-col items-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-500"></div>
                    <p className="mt-4 text-lg text-indigo-600 font-medium">Loading your authored stories...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center p-10 bg-red-50 border border-red-400 text-red-800 rounded-xl max-w-xl mx-auto mt-10 shadow-lg">
                <h2 className="text-2xl font-bold mb-3">Error Accessing Dashboard</h2>
                <p>{error}</p>
                <Link to="/login" className="mt-4 inline-block bg-blue-500 text-white py-2 px-4 rounded-full hover:bg-blue-600 transition">Go to Login</Link>
            </div>
        );
    }
    
    if (stories.length === 0) {
        return (
            <div className="text-center p-10 bg-yellow-50 rounded-xl max-w-xl mx-auto mt-10 shadow-lg border-t-4 border-yellow-500">
                <h2 className="text-2xl font-semibold text-yellow-800 mb-4">You Haven't Posted Anything!</h2>
                <p className="text-gray-700 mb-6">Start sharing your creative stories with the world.</p>
                <p className="inline-block bg-indigo-600 text-white py-3 px-8 rounded-full hover:bg-indigo-700 transition transform hover:scale-105 shadow-xl font-semibold">
                    Create New Story
                </p>
            </div>
        );
    }
    console.log(stories)

    return (
        <div className="container mx-auto p-6 md:p-10 bg-gray-50 min-h-screen">
            <h1 className="text-5xl font-extrabold text-gray-900 mb-10 text-center">
                Your Published Stories
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {stories.map(item => (
                    <StoryPostCard key={item._id} story={item} />
                ))}

       
            </div>

       <StoryGrow/>     
      <AppGrow/>
          
        </div>
    );
}

export default AdminPosts;


