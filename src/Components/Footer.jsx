const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-purple-900 via-gray-900 to-indigo-900 text-gray-300 py-10  px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        {/* Left section */}
        <div>
          <h2 className="text-3xl font-extrabold text-white mb-2">🚀 DevTinder</h2>
          <p className="text-sm text-gray-400">
            Connecting Devs, One Swipe at a Time
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-col md:flex-row gap-4 text-sm">
          {["Home", "About", "Contact", "Privacy"].map((item) => (
            <a
              key={item}
              href="#"
              className="hover:text-white transition duration-300"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 text-white text-xl">
          <a
            href="#"
            className="hover:text-pink-400 transition-transform transform hover:scale-125"
          >
            <i className="fab fa-facebook-f"></i>
          </a>
          <a
            href="#"
            className="hover:text-blue-400 transition-transform transform hover:scale-125"
          >
            <i className="fab fa-twitter"></i>
          </a>
          <a
            href="#"
            className="hover:text-gray-400 transition-transform transform hover:scale-125"
          >
            <i className="fab fa-github"></i>
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} DevTinder. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;



