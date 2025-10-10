import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { MdOutlineRoundaboutRight } from "react-icons/md";
import { MdMedicalServices } from "react-icons/md";
import { BsFilePost } from "react-icons/bs";
import { FaHashtag } from "react-icons/fa6";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-transparent absolute left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-16">
          {/* === Logo === */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="flex flex-col mt-20 items-center">
              <div>
                <span className="text-[#fff] font-extrabold text-3xl group-hover:text-[#efac02] transition-colors duration-300">
                  Post
                </span>
                <span className="text-[#efac02] font-extrabold text-3xl group-hover:text-[#fff] transition-colors duration-300">
                  ify
                </span>
              </div>
              <div className="w-[100px] h-[100px]">
                <img src="/images/postify.svg" alt="" />
              </div>
            </div>
          </Link>

          {/* === Navigation Links === */}
          <div>
            <nav className="flex justify-center items-center space-x-4 bg-transparent  py-4">
              <Link
                to="/"
                className="px-4 py-2 rounded-full text-lg font-bold text-white transition-all duration-300"
              >
                Home
              </Link>
              <Link
                to="/dashboard"
                className="px-4 py-2 rounded-full text-lg font-bold text-white transition-all duration-300"
              >
                Dashboard
              </Link>
              <Link
                to="/features"
                className="px-4 py-2 rounded-full text-lg font-bold text-white transition-all duration-300"
              >
                Services
              </Link>
              <Link
                to="/about"
                className="px-4 py-2 rounded-full text-lg font-bold text-white transition-all duration-300"
              >
                About
              </Link>
              <Link
                to="/registration"
                className="px-4 py-2 rounded-full text-lg font-bold text-white transition-all duration-300"
              >
                Registration
              </Link>
              <Link
                to="/login"
                className="px-4 py-2 rounded-full text-lg font-bold text-white transition-all duration-300"
              >
                Login
              </Link>
              <Link
                to="/contact"
                className="px-4 py-2 rounded-full text-lg font-bold text-white transition-all duration-300"
              >
                Contact Us
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
