"use client"

import { useState } from "react"
import ScheduleConfirmation from "../components/ScheduleConfirmation"

export default function CreatePost() {
  const [postContent, setPostContent] = useState("")
  const [scheduledDate, setScheduledDate] = useState("")
  const [scheduledTime, setScheduledTime] = useState("")
  const [showConfirmation, setShowConfirmation] = useState(false)

  const handleSchedulePost = (e) => {
    e.preventDefault()

    if (!postContent || !scheduledDate || !scheduledTime) {
      alert("Please fill in all fields")
      return
    }

    setShowConfirmation(true)
  }

  const handleAutomaticPost = () => {
    alert("Automatic Posting feature is coming soon! Stay tuned for updates.")
  }

  const handleCloseConfirmation = () => {
    setShowConfirmation(false)
    setPostContent("")
    setScheduledDate("")
    setScheduledTime("")
  }

  return (
    <div className="min-h-screen bg-dark-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Create Your Post</h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            Compose your content and schedule it for the perfect time.
          </p>
        </div>

        <div className="bg-dark-100 border border-gray-800 rounded-lg p-8">
          <form onSubmit={handleSchedulePost}>
            <div className="mb-6">
              <label htmlFor="postContent" className="block text-white font-medium mb-2">
                Post Content
              </label>
              <textarea
                id="postContent"
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="What's on your mind?"
                rows={6}
                className="w-full bg-dark-200 border border-gray-800 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors resize-none"
              />
              <p className="text-gray-400 text-sm mt-2">{postContent.length} characters</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label htmlFor="scheduledDate" className="block text-white font-medium mb-2">
                  Schedule Date
                </label>
                <input
                  type="date"
                  id="scheduledDate"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="w-full bg-dark-200 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label htmlFor="scheduledTime" className="block text-white font-medium mb-2">
                  Schedule Time
                </label>
                <input
                  type="time"
                  id="scheduledTime"
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                  className="w-full bg-dark-200 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="submit"
                className="flex-1 bg-primary hover:bg-green-600 text-white font-medium py-3 rounded-lg transition-colors"
              >
                Schedule Post
              </button>

              <button
                type="button"
                onClick={handleAutomaticPost}
                className="flex-1 bg-dark-200 hover:bg-dark-300 text-white font-medium py-3 rounded-lg border border-gray-800 transition-colors"
              >
                Automatic Post
              </button>
            </div>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-800">
            <h3 className="text-white font-semibold mb-4">Quick Tips</h3>
            <ul className="space-y-2">
              <li className="flex items-start space-x-2">
                <svg
                  className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-gray-400 text-sm">
                  Schedule posts during peak engagement hours for better reach
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <svg
                  className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-gray-400 text-sm">
                  Use the Hashtag Planner to find relevant tags for your content
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <svg
                  className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-gray-400 text-sm">Keep your content concise and engaging for maximum impact</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <ScheduleConfirmation
        isOpen={showConfirmation}
        onClose={handleCloseConfirmation}
        scheduledDate={scheduledDate}
        scheduledTime={scheduledTime}
      />
    </div>
  )
}
