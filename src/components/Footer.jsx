export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-4">ReactBlog</h3>
          <p className="text-sm">Your source for React tips, tutorials, and best practices.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Connect</h4>
          <ul className="space-y-2 text-sm">
            <li>Twitter</li>
            <li>GitHub</li>
            <li>LinkedIn</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Subscribe</h4>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-2 bg-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>
      <div className="border-t border-gray-800 pt-8 text-center text-sm">
        © {currentYear} ReactBlog. Built with ❤️ using React + Tailwind CSS
      </div>
    </footer>
  );
}
