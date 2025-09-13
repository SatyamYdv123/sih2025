import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, User } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    alert("Logged out successfully!");
    navigate("/");
  };

  return (
    <nav className="bg-blue-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          <div className="flex items-center">
            <span className="text-2xl font-bold cursor-pointer">
              SmartClassroom
            </span>
          </div>

          
          <div className="hidden md:flex space-x-6">
            <Link to="/dashboard" className="hover:text-gray-200">
              Dashboard
            </Link>
            <Link to="/faculty" className="hover:text-gray-200">
              Faculty
            </Link>
            <Link to="/classrooms" className="hover:text-gray-200">
              Classrooms
            </Link>
            <Link to="/timetable" className="hover:text-gray-200">
              Timetable
            </Link>
            <Link to="/approvals" className="hover:text-gray-200">
              Approvals
            </Link>
          </div>

          
          <div className="hidden md:flex items-center relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center space-x-2 bg-blue-600 px-3 py-1 rounded-lg hover:bg-blue-500"
            >
              <User size={20} />
              <span>Account</span>
            </button>

            {isOpen && (
              <div className="absolute right-0 top-12 w-48 bg-white text-gray-700 shadow-lg rounded-lg overflow-hidden">
                <button
                  onClick={() => navigate("/profile")}
                  className="w-full px-4 py-2 text-left hover:bg-gray-100"
                >
                  Profile
                </button>
               
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-600">
          <Link
            to="/dashboard"
            className="block px-4 py-2 hover:bg-blue-500"
            onClick={() => setIsOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            to="/faculty"
            className="block px-4 py-2 hover:bg-blue-500"
            onClick={() => setIsOpen(false)}
          >
            Faculty
          </Link>
          <Link
            to="/classrooms"
            className="block px-4 py-2 hover:bg-blue-500"
            onClick={() => setIsOpen(false)}
          >
            Classrooms
          </Link>
          <Link
            to="/timetable"
            className="block px-4 py-2 hover:bg-blue-500"
            onClick={() => setIsOpen(false)}
          >
            Timetable
          </Link>
          <Link
            to="/approvals"
            className="block px-4 py-2 hover:bg-blue-500"
            onClick={() => setIsOpen(false)}
          >
            Approvals
          </Link>
          <button
            onClick={handleLogout}
            className="block w-full text-left px-4 py-2 text-red-300 hover:bg-blue-500"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
