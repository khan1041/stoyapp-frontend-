
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { freeStory } from './FreeStory'

function FreeView() {
  const [story, setStory] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    // Convert the ID from a string to a number for comparison
    const storyId = parseInt(id, 10);
    // Find the story in the array
    const foundStory = freeStory.find(item => item.id === storyId);
    setStory(foundStory);
  }, [id]);

  if (!story) {
    // A simple loading or "not found" state
    return (
      <div className="flex justify-center items-center h-screen text-xl text-gray-600">
        Story not found.
      </div>
    );
  }

  // Split the content into paragraphs for better readability
  const paragraphs = story.content.split('\n').filter(p => p.trim() !== '');

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl font-sans">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Story Photo */}
        <div className="relative w-full h-80 md:h-96 mt-11">
          <img
            src={story.photo}
            alt={story.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Story Content */}
        <div className="p-6 md:p-10">
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-6">
            {story.title}
          </h1>

          {/* Paragraphs */}
          <div className="prose max-w-none text-gray-700 leading-relaxed text-justify">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="mb-4">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FreeView;