
import React from "react";

const socialLinks = [
  {
    href: "https://facebook.com",
    label: "Facebook",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22 12c0-5.522-4.478-10-10-10S2 6.478 2 12c0 5.006 3.657 9.127 8.438 9.877v-6.987h-2.54v-2.89h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.261c-1.243 0-1.631.771-1.631 1.562v1.875h2.773l-.443 2.89h-2.33v6.987C18.343 21.127 22 17.006 22 12z"/>
      </svg>
    ),
  },
  {
    href: "https://youtube.com",
    label: "YouTube",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M21.8 8.001s-.2-1.401-.8-2.001c-.8-.8-1.7-.8-2.1-.8C15.1 5 12 5 12 5h-.1s-3.1 0-6.9.2c-.4 0-1.3 0-2.1.8-.6.6-.8 2.001-.8 2.001S2 9.601 2 11.201v1.601c0 1.601.2 3.201.2 3.201s.2 1.401.8 2.001c.8.8 1.7.8 2.1.8 2.8.2 6.9.2 6.9.2s3.1 0 6.9-.2c.4 0 1.3 0 2.1-.8.6-.6.8-2.001.8-2.001s.2-1.601.2-3.201v-1.601c0-1.601-.2-3.201-.2-3.201zM9.75 15.001v-6l6 3-6 3z"/>
      </svg>
    ),
  },
  {
    href: "https://github.com",
    label: "GitHub",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.304.762-1.604-2.665-.305-5.466-1.334-5.466-5.93 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 013.003-.404c1.018.005 2.045.138 3.003.404 2.291-1.553 3.297-1.23 3.297-1.23.653 1.653.242 2.873.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.803 5.624-5.475 5.921.43.371.823 1.102.823 2.222v3.293c0 .322.218.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    ),
  },
  {
    href: "https://twitter.com",
    label: "Twitter",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 4.557a9.83 9.83 0 01-2.828.775 4.932 4.932 0 002.165-2.724c-.951.555-2.005.959-3.127 1.184a4.916 4.916 0 00-8.384 4.482C7.691 8.094 4.066 6.13 1.64 3.161c-.427.734-.666 1.581-.666 2.475 0 1.708.87 3.216 2.188 4.099a4.904 4.904 0 01-2.229-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.936 4.936 0 01-2.224.084c.627 1.956 2.444 3.377 4.6 3.418A9.867 9.867 0 010 21.543a13.94 13.94 0 007.548 2.212c9.058 0 14.009-7.513 14.009-14.009 0-.213-.005-.425-.014-.636A10.025 10.025 0 0024 4.557z"/>
      </svg>
    ),
  },
];

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-purple-700 via-pink-500 to-red-500 text-white py-10 mt-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        {/* Logo & Copyright */}
        <div className="mb-4 md:mb-0 flex items-center gap-3 text-center md:text-left">
          <span className="text-3xl font-extrabold">📚</span>
          <span className="font-bold text-xl tracking-wide">StoryApp</span>
          <span className="ml-2 text-sm opacity-80">&copy; {new Date().getFullYear()}</span>
        </div>
        {/* Social Icons */}
        <div className="flex gap-6 mb-4 md:mb-0">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="hover:text-yellow-300 transition transform hover:scale-125"
            >
              {item.icon}
            </a>
          ))}
        </div>
        {/* Footer Text */}
        <div className="mt-4 md:mt-0 text-center md:text-right text-sm opacity-90">
          Made with <span className="text-yellow-300">♥</span> by <span className="font-semibold">StoryApp Team</span>
        </div>
      </div>
      <div className="border-t border-pink-300 mt-8 pt-4 text-center text-xs opacity-70">
        All rights reserved. | Privacy Policy | Terms of Service
      </div>
    </footer>
  );
};

export default Footer;