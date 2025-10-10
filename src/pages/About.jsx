import TeamCard from "../components/TeamCard";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-indigo-100 text-gray-800">
      {/* SECTION 1: HERO */}
      <section
        style={{ backgroundImage: "url('/images/abouthero.jpeg')" }}
        className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-end text-center relative"
      >
        <div className="absolute inset-0 bg-black/40"></div>{" "}
        {/* Optional dark overlay for contrast */}
        <div className="relative z-10 max-w-4xl px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-white drop-shadow-md">
            About Social Planner
          </h1>
          <p className="text-lg text-indigo-100 max-w-2xl mx-auto">
            Your trusted partner in social media management.
          </p>
        </div>
      </section>

      {/* SECTION 2: TEAM */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#fbfafc] via-[#e7e4ea] to-[#d6d5d6] py-24 px-6 relative">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#350650] mb-4">
            Meet Our Team
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-16">
            Passionate minds behind SocialPlanner — blending creativity,
            strategy, and technology to make social media effortless.
          </p>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Card 1 */}
            <TeamCard
              name="Hafsa Abdul Razzaq"
              role="Frontend Developer"
              description="Focused on elegant design and seamless user experiences."
              image="/images/hafsa.jpeg"
            />

            <TeamCard
              name="Tasmia Anwar"
              role="Backend Developer"
              description="Crafting responsive and dynamic user interfaces."
              image="/images/tasmia.jpeg"
            />

            <TeamCard
              name="Aamna Amjad"
              role="Project Manager"
              description="Ensuring smooth collaboration and timely delivery."
              image="/images/amna.jpeg"
            />
          </div>
        </div>
      </section>

      {/* SECTION 3: MISSION + OFFERS + CONTACT */}
      <section className="py-20 bg-gradient-to-br from-[#1d0131] via-[#20013b] to-[#30015a]">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-[#eda405] mb-14">
          What We Offer
        </h2>
        <p className="text-center text-gray-200 max-w-2xl mx-auto mb-14 text-lg leading-relaxed">
          Discover tools designed to simplify your workflow, boost engagement,
          and help your brand shine across every platform.
        </p>

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          {/* Mission */}
          <div className="bg-white p-8 rounded-2xl border border-[#41058b]/30 hover:border-[#b026ff]/60 shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-500">
            <h2 className="text-2xl font-bold text-[#5c2484] mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              At{" "}
              <span className="text-[#7a00cc] font-semibold">
                SocialPlanner
              </span>
              , we believe that managing social media should be simple,
              efficient, and effective. Our mission is to empower content
              creators, businesses, and social media managers with tools that
              streamline their workflow and maximize online presence.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We're committed to providing intuitive features that save you time
              while helping you maintain consistent engagement with your
              audience across all platforms.
            </p>
          </div>

          {/* What We Offer */}
          <div className="bg-white p-8 rounded-2xl border border-[#41058b]/30 hover:border-[#b026ff]/60 shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-500">
            <h2 className="text-2xl font-bold text-[#5c2484] mb-6">
              What We Offer
            </h2>

            {/* Feature 1 */}
            <div className="flex items-start space-x-4 mb-5 group">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f5e1ff] to-[#ede0ff] rounded-lg flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <svg
                  className="w-5 h-5 text-[#7a00cc]"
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
              </div>
              <div>
                <h3 className="text-[#3b0066] font-semibold">
                  Smart Scheduling
                </h3>
                <p className="text-gray-600 text-sm">
                  Plan and schedule your posts with precision timing.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start space-x-4 mb-5 group">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f5e1ff] to-[#ede0ff] rounded-lg flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <svg
                  className="w-5 h-5 text-[#7a00cc]"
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
              </div>
              <div>
                <h3 className="text-[#3b0066] font-semibold">
                  Hashtag Intelligence
                </h3>
                <p className="text-gray-600 text-sm">
                  Generate relevant hashtags to boost your visibility.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-start space-x-4 group">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f5e1ff] to-[#ede0ff] rounded-lg flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <svg
                  className="w-5 h-5 text-[#7a00cc]"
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
              </div>
              <div>
                <h3 className="text-[#3b0066] font-semibold">
                  Automation Tools
                </h3>
                <p className="text-gray-600 text-sm">
                  Streamline your workflow with automated posting features.
                </p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-2 bg-white p-8 rounded-2xl border border-[#41058b]/30 hover:border-[#b026ff]/60 shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-500 mt-10">
            <h2 className="text-2xl font-bold text-[#5c2484] mb-4">
              Contact Us
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Have questions or feedback? We’d love to hear from you!
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {/* Email */}
              <div className="flex items-center gap-4 bg-gradient-to-br from-[#f5e1ff] to-[#ede0ff] rounded-xl p-4 border border-[#41058b]/20 hover:border-[#b026ff]/40 hover:scale-[1.03] transition-all duration-300">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-inner">
                  <svg
                    className="w-6 h-6 text-[#7a00cc]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[#3b0066] font-medium">Email</p>
                  <p className="text-gray-600 text-sm">
                    info@socialplanner.com
                  </p>
                </div>
              </div>

              {/* Support */}
              <div className="flex items-center gap-4 bg-gradient-to-br from-[#f5e1ff] to-[#ede0ff] rounded-xl p-4 border border-[#41058b]/20 hover:border-[#b026ff]/40 hover:scale-[1.03] transition-all duration-300">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-inner">
                  <svg
                    className="w-6 h-6 text-[#7a00cc]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[#3b0066] font-medium">Support</p>
                  <p className="text-gray-600 text-sm">
                    support@socialplanner.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
