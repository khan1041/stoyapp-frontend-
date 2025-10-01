

// components/SuccessPage.jsx
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useUser } from '../context/userContext';

const SuccessPage = () => {
  const location = useLocation();
  const [status, setStatus] = useState('Verifying your payment...');
 const {fetchUserDataAndStories}=useUser()

  useEffect(() => {
    
    const query = new URLSearchParams(location.search);
    const sessionId = query.get('session_id');

    if (sessionId) {
      verifyPayment(sessionId);
    } else {
      setStatus('Payment verification failed. Session ID missing.');
    }
  }, [location.search]);

  const verifyPayment = async (sessionId) => {
    try {
      const response = await fetch(`https://stoyapp-backend-1.onrender.com/api/story/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,

        },
        body: JSON.stringify({ sessionId }),
      });
      const data = await response.json();
     
      if (data.success) {
        fetchUserDataAndStories()
        setStatus('Payment successful! Your purchase is complete. 🎉');
      } else {
        setStatus(`Payment verification failed: ${data.message}`);
      }
    } catch (error) {
      console.error('Error during verification:', error);
      setStatus('Failed to verify payment. Please contact support.');
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Payment Status</h1>
      <p>{status}</p>
      <Link to={`/`} className='text-white bg-blue-500 rounded-2xl'>GO TO HOME</Link>
    </div>
  );
};

export default SuccessPage;
