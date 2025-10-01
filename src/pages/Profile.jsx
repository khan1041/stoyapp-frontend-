
import React, { useState } from 'react';
import { useUser } from '../context/userContext';
import { Link } from 'react-router-dom';
import Loading from './Loading';
import StoryCreate from '../Adminpage/StoryCreate';
import AdminPosts from '../Adminpage/AdminPost';

const Profile = () => {
  const { user } = useUser();
  const [activeTab, setActiveTab] = useState('profile'); // State to manage the active tab/view

  // Show a loading message while the profile data is being fetched
  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <div className="text-center">
          <Loading />
          <p className="mt-4 text-xl text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  // A helper function to render the correct content based on the activeTab state
  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <>
            {/* User Info Section */}
            <section className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">{user.name}</h1>
              <p className="text-lg text-gray-600 font-medium">{user.email}</p>
            </section>
            <hr className="my-8 border-t-2 border-gray-200" />
            {/* Parcels/Items Section */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-700 mb-6">The ones I buy</h2>
              {user.parscess && user.parscess.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {user.parscess.map((item) => (
                    <article
                      key={item._id}
                      className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md transition transform hover:scale-105 hover:shadow-xl duration-300"
                    >
                      <figure className="w-full h-48 overflow-hidden">
                        <img
                          src={item.images}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </figure>
                      <div className="p-4">
                        <h3 className="text-xl font-bold text-gray-800 truncate">{item.name}</h3>
                        <Link
                          to={`/details/${item._id}`}
                          className="mt-4 inline-block w-full bg-blue-600 text-white text-center font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                        >
                          View Details
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="text-center text-gray-500 py-10">
                  <p className="text-lg">You don't have any items yet.</p>
                  <p>Start adding some to see them here!</p>
                </div>
              )}
            </section>
          </>
        );
        // Assuming MyStories component shows posts created by the user
      case 'create-story':
        return <StoryCreate />;
      case 'admin-posts':
        return <AdminPosts />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        {/* Tab Navigation */}
        <nav className="flex flex-wrap justify-center sm:justify-start -mb-px">
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3 px-6 text-lg font-medium ${
              activeTab === 'profile'
                ? 'border-b-4 border-blue-500 text-blue-600'
                : 'text-gray-600 hover:text-gray-800 hover:border-b-2 border-gray-300'
            } focus:outline-none transition-colors duration-200`}
          >
            My Profile
          </button>
          
          {user.role === 'admin' && (
            <>
              <button
                onClick={() => setActiveTab('create-story')}
                className={`py-3 px-6 text-lg font-medium ${
                  activeTab === 'create-story'
                    ? 'border-b-4 border-blue-500 text-blue-600'
                    : 'text-gray-600 hover:text-gray-800 hover:border-b-2 border-gray-300'
                } focus:outline-none transition-colors duration-200`}
              >
                Create Story
              </button>
              <button
                onClick={() => setActiveTab('admin-posts')}
                className={`py-3 px-6 text-lg font-medium ${
                  activeTab === 'admin-posts'
                    ? 'border-b-4 border-blue-500 text-blue-600'
                    : 'text-gray-600 hover:text-gray-800 hover:border-b-2 border-gray-300'
                } focus:outline-none transition-colors duration-200`}
              >
                Admin Posts
              </button>
            </>
          )}
        </nav>

        <div className="mt-8 p-6 bg-white rounded-lg shadow-lg">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Profile;