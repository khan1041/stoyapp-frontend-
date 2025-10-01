

import React, { useState } from 'react';
import { useUser } from '../context/userContext';
import { Link } from 'react-router-dom';
function Login() {
  const { login } = useUser();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(formData);
      setMessage("Login successful!");
      // Optionally redirect or clear form
    } catch (err) {
      setMessage("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-white p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-purple-700 text-center">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="Enter your email"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="Enter your password"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2 rounded font-bold hover:bg-purple-700 transition"
        >
          Login
        </button>
        {message && (
          <div className="text-center mt-4 text-sm text-green-600">{message}</div>
        )}
      </form>
      <div className='mt-3 ml-14'>
              <Link to={'/register'} className='text-shadow-purple-400' >You have not acount? <span className='text-blue-500'>register </span> </Link>

      </div>
    </div>
  );
}

export default Login;

