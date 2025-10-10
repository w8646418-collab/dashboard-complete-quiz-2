"use client"

import { useState } from "react"

export default function HashtagPlanner() {
  const [keyword, setKeyword] = useState("")
  const [generatedHashtags, setGeneratedHashtags] = useState([])
  const [copied, setCopied] = useState(false)

  const generateHashtags = (e) => {
    e.preventDefault()

    if (!keyword.trim()) {
      alert("Please enter a keyword")
      return
    }

    const baseKeyword = keyword.toLowerCase().replace(/\s+/g, "")

    const hashtags = [
      `#${baseKeyword}`,
      `#${baseKeyword}daily`,
      `#${baseKeyword}life`,
      `#${baseKeyword}love`,
      `#${baseKeyword}gram`,
      `#${baseKeyword}community`,
      `#${baseKeyword}inspiration`,
      `#${baseKeyword}goals`,
      `#${baseKeyword}vibes`,
      `#${baseKeyword}style`,
      `#insta${baseKeyword}`,
      `#${baseKeyword}lovers`,
      `#${baseKeyword}addict`,
      `#${baseKeyword}obsessed`,
      `#${baseKeyword}world`,
    ]

    setGeneratedHashtags(hashtags)
    setCopied(false)
  }

  const copyToClipboard = () => {
    const hashtagText = generatedHashtags.join(" ")
    navigator.clipboard.writeText(hashtagText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-dark-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Hashtag Planner</h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            Generate relevant hashtags to boost your post visibility and engagement.
          </p>
        </div>

        <div className="bg-dark-100 border border-gray-800 rounded-lg p-8 mb-8">
          <form onSubmit={generateHashtags}>
            <div className="mb-6">
              <label htmlFor="keyword" className="block text-white font-medium mb-2">
                Enter Your Keyword
              </label>
              <input
                type="text"
                id="keyword"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="e.g., fitness, travel, food"
                className="w-full bg-dark-200 border border-gray-800 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-green-600 text-white font-medium py-3 rounded-lg transition-colors"
            >
              Generate Hashtags
            </button>
          </form>
        </div>

        {generatedHashtags.length > 0 && (
          <div className="bg-dark-100 border border-gray-800 rounded-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Generated Hashtags</h2>
              <button
                onClick={copyToClipboard}
                className="flex items-center space-x-2 bg-dark-200 hover:bg-dark-300 text-white px-4 py-2 rounded-lg border border-gray-800 transition-colors"
              >
                {copied ? (
                  <>
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                    <span>Copy All</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              {generatedHashtags.map((hashtag, index) => (
                <span
                  key={index}
                  className="bg-dark-200 border border-gray-800 text-primary px-4 py-2 rounded-lg text-sm font-medium hover:border-primary transition-colors cursor-default"
                >
                  {hashtag}
                </span>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-gray-800">
              <h3 className="text-white font-semibold mb-4">Hashtag Tips</h3>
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
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-gray-400 text-sm">
                    Use a mix of popular and niche hashtags for better reach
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
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-gray-400 text-sm">Instagram allows up to 30 hashtags per post</span>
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
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-gray-400 text-sm">Research trending hashtags in your niche regularly</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
