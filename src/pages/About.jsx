export default function About() {
  return (
    <div className="pt-24 max-w-5xl mx-auto px-4">
      <h1 className="text-4xl font-bold text-center mb-6 text-gray-900">
        About ReactBlog
      </h1>
      <p className="text-gray-700 text-lg leading-relaxed mb-8 text-center">
        Welcome to <span className="text-blue-600 font-semibold">ReactBlog</span> —
        your go-to space for tutorials, coding tips, and web development insights.
        We focus on React, JavaScript, and modern frontend tools that empower developers
        to build amazing web apps faster.
      </p>
      <div className="grid md:grid-cols-2 gap-8 mt-10">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-3 text-gray-800">
            🚀 Our Mission
          </h2>
          <p className="text-gray-600">
            To help developers learn React and Tailwind CSS with hands-on examples,
            easy tutorials, and modern coding practices that make development fun.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-3 text-gray-800">
            💡 What We Offer
          </h2>
          <p className="text-gray-600">
            Articles, snippets, and guides designed to simplify frontend
            development. Whether you're a beginner or pro, there’s something
            here for you.
          </p>
        </div>
      </div>
    </div>
  );
}
