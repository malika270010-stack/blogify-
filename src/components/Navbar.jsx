import React from "react";

import { FaPen } from "react-icons/fa";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className="bg-white-300 w-full px-10 py-6">
      <div className="w-full flex justify-between items-center">
        <a href="/" className="text-4xl font-bold text-[#8524E5] flex gap-5">
          <FaPen />
          Blogify
        </a>

        <div className="flex gap-10 text-2xl">
          <a href="/">Home</a>
          <Link to="/posts">Posts</Link>
          <Link to="/auth">Login</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
