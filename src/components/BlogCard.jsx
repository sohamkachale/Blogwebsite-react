import { useState } from "react";
import { Heart, ArrowRight } from "lucide-react";

export default function BlogCard({ blog, onBlogClick }) {
  const [liked, setLiked] = useState(false);
  return (
    <div
      onClick={() => onBlogClick(blog.id)}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all cursor-pointer"
    >
      <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" />
      <div className="p-5">
        <span className="text-sm text-gray-500">{blog.date}</span>
        <h3 className="text-lg font-bold text-gray-900 mt-2">{blog.title}</h3>
        <p className="text-gray-600 text-sm mt-2 mb-4">{blog.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-blue-600 font-semibold flex items-center gap-1">
            Read More <ArrowRight size={16} />
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLiked(!liked);
            }}
            className={`transition ${liked ? "text-red-500" : "text-gray-400"}`}
          >
            <Heart size={20} fill={liked ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </div>
  );
}
