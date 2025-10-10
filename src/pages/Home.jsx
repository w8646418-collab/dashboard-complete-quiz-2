import { Link } from "react-router-dom";
import FeatureHomeCard from "../components/FeatureHomeCard";
import CtaCard from "../components/CtaCard";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import InspirationCard from "../components/InspirationCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-indigo-100 text-gray-800">
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#5c2484] mb-6">
            Everything You Need to Grow Your Brand
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 mb-16">
            Intuitive tools that help you manage content, analyze performance,
            and stay consistent across every platform.
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureHomeCard
              icon={
                <svg
                  className="w-8 h-8 text-[#7a00cc]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              }
              title="Post Scheduling"
              description="Plan and publish your posts at the perfect time to boost engagement."
            />

            <FeatureHomeCard
              icon={
                <svg
                  className="w-8 h-8 text-[#7a00cc]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                  />
                </svg>
              }
              title="Hashtag Planner"
              description="Find the right hashtags to amplify your reach and connect with your audience."
            />

            <FeatureHomeCard
              icon={
                <svg
                  className="w-8 h-8 text-[#7a00cc]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              }
              title="Automatic Posting"
              description="Automate your social strategy and let the system post for you effortlessly."
            />
          </div>
        </div>
      </section>

      {/* CALENDAR  */}
      <section className="bg-gradient-to-br from-[#250234] via-[#3a005a] to-[#37034f] py-20 relative overflow-hidden">
        <h2 className="text-5xl font-bold text-center text-[#f6c90e] leading-tight mb-4">
          Manage Your Content at a Glance
        </h2>
        <p className="text-gray-200 text-center text-lg pb-10 leading-relaxed">
          Stay organized, track campaigns, and visualize your social schedule —
          all in one intuitive dashboard built to save time.
        </p>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10 mt-5 items-start">
          {/* LEFT CONTENT */}
          <div className="space-y-10">
            {/* STATS CARDS */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { num: "12", label: "Scheduled Posts" },
                { num: "8", label: "Completed Posts" },
                { num: "3", label: "Pending Reviews" },
                { num: "2", label: "Collaborations" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white/90 p-6 rounded-2xl shadow-md hover:shadow-lg border border-white/40 text-center transition-all duration-300 hover:scale-[1.03]"
                >
                  <div className="text-3xl font-bold text-[#5c2484]">
                    {item.num}
                  </div>
                  <div className="text-gray-600 text-sm mt-1">{item.label}</div>
                </div>
              ))}
            </div>

            {/* UPCOMING POST CARD */}
            <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl  border border-white/30 hover:shadow-2xl transition duration-300">
              <h3 className="text-lg font-semibold text-[#5c2484] mb-4">
                Upcoming Post
              </h3>
              <div className="flex items-center gap-4">
                <img
                  src="https://images.openai.com/thumbnails/url/kffOsHicu5meUVJSUGylr5-al1xUWVCSmqJbkpRnoJdeXJJYkpmsl5yfq5-Zm5ieWmxfaAuUsXL0S7F0Tw62MPYuNLcIyC0sTyuM8HdxLKkMKvH2SA0x8HELjPL38vR1Mgq2zHf2cvQvVyu2NTQAAP-pJFE"
                  alt="Upcoming Post"
                  className="w-20 h-20 object-cover rounded-xl"
                />
                <div>
                  <h4 className="font-semibold text-gray-800">
                    🌟 Product Launch Reel
                  </h4>
                  <p className="text-gray-500 text-sm mt-1">
                    Scheduled for October 21, 2025
                  </p>
                  <span className="mt-2 inline-block px-3 py-1 text-xs font-medium bg-[#7a00cc]/10 text-[#7a00cc] rounded-full">
                    Instagram • Reel
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CALENDAR PREVIEW */}
          <div className="bg-white rounded-3xl shadow-[0_0_60px_rgba(122,0,204,0.15)] p-8 border border-gray-100 hover:shadow-[0_0_80px_rgba(122,0,204,0.25)] transition-all duration-500">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-[#5c2484]">
                  October 2025
                </h3>
                <p className="text-sm text-gray-500">
                  Monthly Content Calendar
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1 text-sm rounded-lg bg-gray-100 hover:bg-gray-200 transition">
                  Prev
                </button>
                <button className="px-3 py-1 text-sm rounded-lg bg-gray-100 hover:bg-gray-200 transition">
                  Next
                </button>
              </div>
            </div>

            {/* DAYS */}
            <div className="grid grid-cols-7 text-center text-sm font-semibold text-gray-500 mb-4">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>

            {/* DATE CELLS */}
            <div className="grid grid-cols-7 gap-2 text-sm">
              {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                <div
                  key={day}
                  className={`relative p-4 rounded-xl border text-center transition-all duration-300 cursor-pointer
            ${
              day === 7
                ? "bg-[#7a00cc] text-white font-semibold"
                : day === 21
                ? "bg-pink-100 border-pink-200"
                : day === 30
                ? "bg-green-100 border-green-200"
                : "bg-white hover:bg-indigo-50 border-gray-100"
            }`}
                >
                  {day}
                  {day === 7 && (
                    <div className="text-[10px] absolute bottom-1 left-1/2 -translate-x-1/2 bg-white/20 px-2 py-0.5 rounded-full">
                      Reels
                    </div>
                  )}
                  {day === 21 && (
                    <div className="text-[10px] absolute bottom-1 left-1/2 -translate-x-1/2 bg-pink-500 text-white px-2 py-0.5 rounded-full">
                      Collab
                    </div>
                  )}
                  {day === 30 && (
                    <div className="text-[10px] absolute bottom-1 left-1/2 -translate-x-1/2 bg-green-500 text-white px-2 py-0.5 rounded-full">
                      Post
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* LEGEND */}
            <div className="mt-6 flex flex-wrap items-center justify-between text-xs text-gray-500">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 bg-[#7a00cc] rounded-full"></span>{" "}
                Scheduled
                <span className="w-3 h-3 bg-green-500 rounded-full ml-4"></span>{" "}
                Published
                <span className="w-3 h-3 bg-pink-500 rounded-full ml-4"></span>{" "}
                Collaboration
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-indigo-100 to-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl md:text-4xl mb-5 font-bold text-[#5c2484]">
                Inspiration Board
              </h2>
              <p className="text-gray-600 mt-1">
                A curated list of prompts and ideas for your next posts.
              </p>
            </div>
            <div className="text-sm text-gray-500">
              Tip: Use these on slow days to stay consistent
            </div>
          </div>

          {/* Cards - Flex Layout */}
          <div className="flex flex-wrap justify-center gap-6">
            <InspirationCard
              title="#MondayMotivation"
              description="Share a short story or quote that motivates your audience."
              example="How we started vs now"
            />
            <InspirationCard
              title="#BehindTheScenes"
              description="Show your process—people love authenticity."
              example="Quick clip of production"
            />
            <InspirationCard
              title="#CustomerSpotlight"
              description="Highlight a customer story or testimonial."
              example="Before and after"
            />
            <InspirationCard
              title="#WeekendVibes"
              description="Share a casual update to humanize your brand."
              example="Team brunch photo"
            />
            <InspirationCard
              title="#LaunchDay"
              description="Create excitement with teasers and countdowns."
              example="3 days to launch"
            />
            <InspirationCard
              title="#HowTo"
              description="Share tutorials or tips that add value to your followers."
              example="1-minute tutorial"
            />
          </div>
        </div>
      </section>

      <section className="relative bg-gradient-to-b from-[#d3cddb] via-indigo-200 to-purple-200 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.15),transparent_70%)]"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#4b1c6f] mb-6 leading-tight">
              Analytics That Tell Your Story
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-md">
              Dive into metrics that actually matter — engagement, consistency,
              and growth. Get insights you can act on.
            </p>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
                  <span>Engagement Rate</span>
                  <span>87%</span>
                </div>
                <div className="h-2 bg-indigo-100 rounded-full overflow-hidden">
                  <div className="h-2 bg-[#7a00cc] w-[87%] rounded-full"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
                  <span>Reach Growth</span>
                  <span>+46%</span>
                </div>
                <div className="h-2 bg-indigo-100 rounded-full overflow-hidden">
                  <div className="h-2 bg-indigo-400 w-[46%] rounded-full"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
                  <span>Scheduled Posts</span>
                  <span>142</span>
                </div>
                <div className="h-2 bg-indigo-100 rounded-full overflow-hidden">
                  <div className="h-2 bg-indigo-300 w-[75%] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-[#7a00cc] to-indigo-400 rounded-full opacity-20 blur-3xl"></div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold text-[#4b1c6f]">
                Engagement Over Time
              </h3>
              <p className="text-gray-500 text-sm">Last 6 Months</p>
            </div>

            <div className="relative h-56 flex items-end justify-between gap-2">
              {[30, 50, 40, 65, 80, 70].map((height, i) => (
                <div
                  key={i}
                  className="flex-1 bg-gradient-to-t from-indigo-300 to-[#7a00cc] rounded-md transition-all duration-300 hover:opacity-90"
                  style={{ height: `${height}%` }}
                ></div>
              ))}
            </div>

            <div className="mt-4 flex justify-between text-xs text-gray-500">
              <span>May</span>
              <span>Jun</span>
              <span>Jul</span>
              <span>Aug</span>
              <span>Sep</span>
              <span>Oct</span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-gradient-to-br from-[#faf5ff] via-white to-[#f3e8ff] py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top_left,rgba(180,0,255,0.15),transparent_70%)]"></div>

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-10 bg-gradient-to-r from-[#5c2484] to-[#9e47ff] bg-clip-text text-transparent">
            FAQ & Support
          </h2>

          <div className="space-y-6">
            {/* Question 1 */}
            <div className="group border border-transparent bg-white/60 backdrop-blur-xl rounded-2xl p-6 shadow-[0_0_25px_rgba(180,0,255,0.08)] hover:shadow-[0_0_45px_rgba(180,0,255,0.2)] hover:-translate-y-1.5 transition-all duration-500">
              <h3 className="font-semibold text-[#5c2484] text-lg flex items-center">
                <span className="mr-2 text-[#b026ff] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  💡
                </span>
                Can I schedule for multiple platforms?
              </h3>
              <p className="text-gray-600 mt-2">
                Yes — schedule and publish to Instagram, X, Facebook, and
                LinkedIn from one place.
              </p>
            </div>

            {/* Question 2 */}
            <div className="group border border-transparent bg-white/60 backdrop-blur-xl rounded-2xl p-6 shadow-[0_0_25px_rgba(180,0,255,0.08)] hover:shadow-[0_0_45px_rgba(180,0,255,0.2)] hover:-translate-y-1.5 transition-all duration-500">
              <h3 className="font-semibold text-[#5c2484] text-lg flex items-center">
                <span className="mr-2 text-[#b026ff] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  💰
                </span>
                How much does it cost?
              </h3>
              <p className="text-gray-600 mt-2">
                Basic plan is free. Premium plans offer advanced analytics and
                team features.
              </p>
            </div>

            {/* Question 3 */}
            <div className="group border border-transparent bg-white/60 backdrop-blur-xl rounded-2xl p-6 shadow-[0_0_25px_rgba(180,0,255,0.08)] hover:shadow-[0_0_45px_rgba(180,0,255,0.2)] hover:-translate-y-1.5 transition-all duration-500">
              <h3 className="font-semibold text-[#5c2484] text-lg flex items-center">
                <span className="mr-2 text-[#b026ff] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  🚀
                </span>
                Is there onboarding?
              </h3>
              <p className="text-gray-600 mt-2">
                Yes — simple guides and tooltips to help you get started
                quickly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CtaCard />
    </div>
  );
}
