
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { freeStory } from '../FreeStory/FreeStory';

function FreeRead() {
  const [expandedId, setExpandedId] = useState(null);
  const navigate = useNavigate();

  const handleReadMore = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleDetails = (id) => {
    navigate(`/free/${id}`);
  };


  // Example CRUD actions (edit/delete) - replace with actual logic as needed

 const outherStoryies = (id) => {
    navigate(`/stories`);
  };

 

  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold text-center mb-10 text-purple-700">Free Stories</h1>
      <div className="grid gap-8 md:grid-cols-2">
        {freeStory.map((story) => (
          <div key={story.id} className="bg-white rounded-xl shadow-lg p-6 flex flex-col">
            <h2 className="text-2xl font-bold mb-2 text-purple-600">{story.title}</h2>
            <img
              src={story.photo}
              alt={story.title}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <p className="text-gray-700 mb-4">
              {expandedId === story.id
                ? story.content
                : story.content.slice(0, 80) + (story.content.length > 180 ? "..." : "")}
            </p>
            <div className="flex gap-3 mb-4">
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                onClick={() =>outherStoryies()}
              >
                MoreStory
              </button>

              <button
                className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
                onClick={() => handleDetails(story.id)}
              >
                Details
              </button>
            
           
            </div>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>Author: {story.author || "Unknown"}</span>
              <span>ID: {story.id}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FreeRead;