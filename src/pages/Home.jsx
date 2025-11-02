import { useState } from "react";
import { Search } from "lucide-react";
import BlogCard from "../components/BlogCard";

export default function Home({ blogs, onBlogClick }) {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredBlogs = blogs.filter((b) =>
    b.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-24 pb-10">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to ReactBlog</h1>
        <p className="text-blue-100 mb-6">Learn React, JavaScript & Web Dev</p>
        <div className="relative max-w-lg mx-auto">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 text-gray-900 rounded-lg focus:ring-2 focus:ring-blue-400"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        {filteredBlogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} onBlogClick={onBlogClick} />
        ))}
      </div>
    </div>
  );
}
