
import React, { use, useEffect, useMemo, useState } from 'react';
import { useUser } from '../context/userContext'; // Assuming this provides the posts array
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from 'recharts';


function StoryGrow() {
const [posts,setposts]=useState("")
const fetchMyStories = async () => {
      try {
        // Retrieve the JWT from localStorage.
        // Make sure your token is stored here after the user logs in.
        const token = localStorage.getItem('token'); 

        if (!token) {
          throw new Error('No authentication token found.');
        }

        const response = await fetch('https://stoyapp-backend-1.onrender.com/api/story/mystories', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            // Pass the token in the Authorization header
            'Authorization': `Bearer ${token}`, 
          },
        });

        if (!response.ok) {
          // Handle non-200 responses
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to fetch stories.');
        }

        const data = await response.json();
        setposts(data.stories);
      } catch (err) {
        console.log(err)
      }
    };
    useEffect(()=>{
     fetchMyStories()
    },[])


    const {user}=useUser()
   console.log(user)
   console.log(posts)
    // Use useMemo to process data efficiently.
    // This function calculates the number of posts created on each day.
    const chartData = useMemo(() => {
        if (!posts || posts.length === 0) {
            return [];
        }

        const dailyPostCount = {};
        posts.forEach(post => {
            const date = new Date(post.createdAt).toLocaleDateString();
            dailyPostCount[date] = (dailyPostCount[date] || 0) + 1;
        });

        // Convert the object into an array of objects for Recharts
        return Object.keys(dailyPostCount).map(date => ({
            name: date,
            'Posts Created': dailyPostCount[date],
        }));
    }, [posts]);

    // Render nothing if there are no posts to show.
    if (!posts || posts.length === 0) {
        return (
            <div className="text-center p-6 bg-yellow-100 rounded-lg shadow-md max-w-xl mx-auto mt-8">
                <p className="font-semibold text-lg text-yellow-800">No posts found to display a graph.</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
               My Post Growth Dashboard
            </h1>

            {/* The rounded card for the graph */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden p-6 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-gray-700">
                    Posts Created Per Day
                </h2>
                <div className="w-full h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={chartData}
                            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar
                                dataKey="Posts Created"
                                fill="#4f46e5"
                                barSize={20} // Adjust bar size for a better look
                                radius={[10, 10, 0, 0]} // Rounded corners on the top of the bars
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}

export default StoryGrow;