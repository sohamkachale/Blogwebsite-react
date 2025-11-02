import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import BlogDetails from "./pages/BlogDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CreateBlog from "./pages/Createblog";
import { initialBlogs } from "./data/blogData";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [blogs, setBlogs] = useState(initialBlogs);
  const [selectedBlogId, setSelectedBlogId] = useState(1);

  const handleBlogClick = (id) => {
    setSelectedBlogId(id);
    setCurrentPage("details");
  };

  const handleBlogCreate = (newBlog) => setBlogs([newBlog, ...blogs]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main>
        {currentPage === "home" && <Home blogs={blogs} onBlogClick={handleBlogClick} />}
        {currentPage === "details" && (
          <BlogDetails blogs={blogs} selectedBlogId={selectedBlogId} />
        )}
        {currentPage === "about" && <About />}
        {currentPage === "contact" && <Contact />}
        {currentPage === "create" && <CreateBlog onBlogCreate={handleBlogCreate} />}
      </main>
      <Footer />
    </div>
  );
}
