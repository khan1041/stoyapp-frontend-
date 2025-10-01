
import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import { 
    ResponsiveContainer, 
    AreaChart, 
    Area, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip 
} from 'recharts';

// IMPORTANT: Replace with the actual URL for your getAlluser endpoint
const API_URL = 'http://localhost:3000/api/user/getusers'; // Assuming a route that returns an array of users

/**
 * Component to fetch user data and display a user growth graph.
 */
function AppGrow() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        
        if (!token) {
            setError("Authentication token not found. You must be an administrator to view this data.");
            setLoading(false);
            return;
        }

        const fetchAllUsers = async () => {
            try {
                const response = await axios.get(API_URL, {
                    headers: {
                        'Authorization': `Bearer ${token}` 
                    }
                });

                if (response.data && response.data.users) {
                    setUsers(response.data.users);
                    setError(null);
                }
            } catch (err) {
                console.error("Fetch error:", err.response ? err.response.data : err.message);
                const message = err.response?.data?.message || 'Error fetching data. Check server status or token validity.';
                
                if (err.response && err.response.status === 401) {
                    setError('Unauthorized: Invalid token or insufficient permissions.');
                } else {
                    setError(message);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchAllUsers();
    }, []);

    // Memoize the data transformation for efficiency
    const growthData = useMemo(() => {
        if (!users || users.length === 0) return [];
        
        // 1. Sort users by creation date
        const sortedUsers = [...users].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        
        let cumulativeUsers = 0;
        const dailyUserCount = {};
        
        sortedUsers.forEach(user => {
            const date = new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });
            if (dailyUserCount[date]) {
                dailyUserCount[date]++;
            } else {
                dailyUserCount[date] = 1;
            }
        });
        
        // 2. Build the cumulative growth data array
        return Object.keys(dailyUserCount).map(date => {
            cumulativeUsers += dailyUserCount[date];
            return {
                name: date,
                'Total Users': cumulativeUsers
            };
        });
    }, [users]);

    // --- Rendering UI States ---

    if (loading) {
        return (
            <div className="flex justify-center items-center p-10 bg-gray-50 rounded-xl shadow-md">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span className="text-gray-700 font-medium">Loading User Data...</span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center p-6 bg-red-100 border-l-4 border-red-500 text-red-700 max-w-lg mx-auto rounded-lg shadow-md">
                <p className="font-bold text-lg mb-2">Fetch Error</p>
                <p>{error}</p>
            </div>
        );
    }

    if (users.length === 0) {
        return (
            <div className="text-center p-6 bg-yellow-50 rounded-lg max-w-lg mx-auto shadow-md border-t-4 border-yellow-500">
                <h2 className="text-2xl font-semibold text-yellow-800 mb-2">No Users Found</h2>
                <p className="text-gray-700">The database returned an empty list.</p>
            </div>
        );
    }
    
    // --- Main Graph Display ---
    return (
        <div className="container mx-auto p-4 md:p-6">
            <h1 className="text-3xl font-extrabold text-indigo-700 mb-6 text-center">
                User Growth Over Time
            </h1>
            
            <div className="bg-white rounded-xl shadow-xl p-4 md:p-8">
                <ResponsiveContainer width="100%" height={400}>
                    <AreaChart data={growthData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="Total Users" stroke="#8884d8" fillOpacity={1} fill="url(#colorUsers)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default AppGrow;

