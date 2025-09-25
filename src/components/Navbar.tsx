import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Leaf } from "lucide-react";

const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Check if user is logged in
  const token = localStorage.getItem("token");

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/services", label: "Services" },
    { path: "/ai-dashboard", label: "AI Dashboard" },
    { path: "/about", label: "About Us" },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login"); // redirect to login
  };

  return (
    <nav className="bg-green-400 shadow-sm border-b border-green-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-green-700" />
            <span className="text-xl font-semibold text-green-900">
              AgriWaste
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  isActive(item.path)
                    ? "text-green-800 bg-green-200"
                    : "text-green-900 hover:text-green-700 hover:bg-green-200/60"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {token ? (
              <>
                <Link
                  to="/seller/create-listing"
                  className="px-3 py-2 text-sm font-medium text-green-900 hover:text-green-700 hover:bg-green-200/60 rounded-md"
                >
                  Create Listing
                </Link>
                <Link
                  to="/buyer/search"
                  className="px-3 py-2 text-sm font-medium text-green-900 hover:text-green-700 hover:bg-green-200/60 rounded-md"
                >
                  Search
                </Link>
                <button
                  onClick={handleLogout}
                  className="ml-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-green-900 hover:text-green-700 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
