

import React from "react";

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white py-16 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
            Discover & Share Amazing <span className="text-yellow-300">Stories</span>
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Join StoryApp to read, write, and explore creative stories from people around the world.
          </p>
          <a
            href="/stories"
            className="inline-block bg-yellow-300 text-purple-700 font-bold px-6 py-3 rounded-full shadow hover:bg-yellow-400 transition"
          >
            Explore Stories
          </a>
        </div>
        {/* Image */}
        <div className="flex-1 flex justify-center md:justify-end">
          <img
            src="https://img.freepik.com/premium-photo/indian-traditional-cartoon-images-person-kids-book-illustration-story-book_981829-1807.jpg"
            alt="Stories"
            className="w-72 h-72 object-cover rounded-2xl shadow-lg border-4 border-white"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;