import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <section className="min-h-screen relative bg-gradient-to-br from-purple-200 via-purple-100 to-indigo-200 text-gray-900 py-16 px-6 mt-23 ">
      {/* Decorative background blur circles */}
      <div className="absolute top-20 left-10 w-60 h-60 bg-purple-400 opacity-30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-yellow-300 opacity-25 blur-3xl rounded-full"></div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-20 mt-8">
          <h1 className="text-5xl font-extrabold text-purple-900 drop-shadow-md text-center md:text-left mb-6 md:mb-0">
            Wel'come to Dashboard ✨
          </h1>
          <button
            onClick={handleLogout}
            className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-8 py-3 rounded-xl font-semibold hover:scale-105 transition-transform shadow-lg"
          >
            Logout
          </button>
        </div>

        {/* Quick Actions */}
        <div className="bg-white/80 backdrop-blur-md border border-purple-100 shadow-2xl rounded-3xl p-16 mx-auto max-w-7xl mt-12">
          {/* <h2 className="text-4xl font-extrabold text-purple-900 mb-12 text-center tracking-wide">
            Quick Actions 🚀
          </h2> */}

          {/* Buttons Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 place-items-center">
            <Link
              to="/create-post"
              className="bg-gradient-to-r from-purple-600 to-purple-700 text-white w-70 h-40 flex items-center justify-center text-xl font-bold rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 text-center"
            >
              ✍️ Create Post
            </Link>

            <Link
              to="/hashtag-planner"
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white w-70 h-40 flex items-center justify-center text-xl font-bold rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 text-center"
            >
              #️⃣ Hashtag Planner
            </Link>

            <Link
              to="/auto-posting"
              className="bg-gradient-to-r from-purple-400 to-purple-500 text-white w-70 h-40 flex items-center justify-center text-xl font-bold rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 text-center"
            >
              🤖 Automatic Posting
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Dashboard;
