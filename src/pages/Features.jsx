import React from "react";

export default function Features() {
  const features = [
    {
      title: "Post Scheduling",
      description:
        "Schedule your social media posts in advance with our intuitive calendar. Plan weeks ahead and never miss your perfect posting time.",
      icon: (
        <svg
          className="w-6 h-6"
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
      ),
      points: [
        "Pick specific date & time",
        "Visual confirmation popup",
        "Easy rescheduling",
        "Multiple post management",
      ],
    },
    {
      title: "Automatic Posting",
      description:
        "Keep your pages active 24/7. Automate your posts and maintain consistent engagement — even while you sleep.",
      icon: (
        <svg
          className="w-6 h-6"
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
      ),
      points: [
        "Automated posting workflows",
        "Multi-platform support",
        "Smart timing optimization",
        "Performance analytics",
      ],
    },
    {
      title: "Hashtag Planner",
      description:
        "Boost reach with trending, niche-specific hashtags generated from your content’s keywords.",
      icon: (
        <svg
          className="w-6 h-6"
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
      ),
      points: [
        "Keyword-based generation",
        "Trending hashtag suggestions",
        "Copy to clipboard",
        "Category-specific tags",
      ],
    },
  ];

  return (
    <div className="bg-gradient-to-br from-[#290357] via-[#3b0558] to-[#2e045f] text-white mt-20">
      {/* HERO SECTION */}
      <section className="py-24 text-center px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Powerful Tools for <br />
          <span className="text-[#d8a406]">Social Media Success</span>
        </h1>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Everything you need to manage, schedule, and optimize your content —
          all from one clean, intuitive dashboard.
        </p>
      </section>

      {/* FEATURES SECTION */}
      <section className="max-w-6xl mx-auto px-6 pb-24 space-y-10">
        {features.map((feature, index) => (
          <div
            key={index}
            className="
        flex flex-col md:flex-row items-center gap-8 
        bg-gradient-to-br from-[#ffffff] via-[#f8f5ff] to-[#f3ecff]
        border border-[#e7d9ff]
        rounded-3xl p-8
        shadow-[0_8px_25px_rgba(176,38,255,0.08)]
        transition-all duration-500 ease-out
        hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(176,38,255,0.25)]
        hover:border-[#b026ff]/40
        hover:bg-gradient-to-tr hover:from-[#faf6ff] hover:to-[#f3e8ff]
      "
          >
            {/* Icon */}
            <div
              className="
          flex-shrink-0 w-20 h-20 rounded-2xl
          bg-gradient-to-br from-[#b026ff]/15 to-[#ff8fe6]/20
          flex items-center justify-center text-[#b026ff] text-3xl
          shadow-[inset_0_0_10px_rgba(255,255,255,0.4)]
          transition-transform duration-500 ease-in-out
          hover:rotate-6 hover:scale-110
        "
            >
              {feature.icon}
            </div>

            {/* Text */}
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2 text-[#3c006b] tracking-wide">
                {feature.title}
              </h2>
              <p className="text-gray-700 mb-5 leading-relaxed text-[15px]">
                {feature.description}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {feature.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 group/item transition-all"
                  >
                    <svg
                      className="w-5 h-5 text-[#b026ff] flex-shrink-0 transition-transform duration-300 group-hover/item:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-600 text-sm group-hover/item:text-[#7a00cc] transition-colors duration-300">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* CTA SECTION */}
      <section className="bg-gradient-to-r from-[#c2afd8] to-[#c3a3ec] py-16 text-center rounded-t-[3rem] shadow-2xl">
        <h2 className="text-3xl text-[#430374] font-bold mb-3">
          Ready to Simplify Your Social Media?
        </h2>
        <p className="text-white/90 mb-6">
          Start planning, automating, and growing — all in one place.
        </p>
        <a
          href="/create-post"
          className="inline-block bg-white text-[#5c2484] font-medium px-8 py-3 rounded-xl hover:bg-[#d8a706] hover:text-white transition"
        >
          Create Your First Post
        </a>
      </section>
    </div>
  );
}
