export default function BlogDetails({ blogs, selectedBlogId }) {
  const blog = blogs.find((b) => b.id === selectedBlogId);

  if (!blog) {
    return (
      <div className="pt-24 text-center text-gray-600 text-lg">
        Blog not found.
      </div>
    );
  }

  return (
    <div className="pt-24 max-w-4xl mx-auto px-4">
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-80 object-cover rounded-xl shadow-lg"
      />
      <div className="mt-6">
        <span className="text-sm text-gray-500">{blog.date}</span>
        <h1 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
          {blog.title}
        </h1>
        <p className="text-gray-700 leading-relaxed mb-8">{blog.content}</p>
        <div className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-medium">
          {blog.category}
        </div>
      </div>
    </div>
  );
}
