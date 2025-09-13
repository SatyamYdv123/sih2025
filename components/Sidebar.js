import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  School,
  Calendar,
  CheckSquare,
  Menu,
  X,
} from "lucide-react";

const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Faculty", path: "/faculty", icon: <Users size={20} /> },
    { name: "Classrooms", path: "/classrooms", icon: <School size={20} /> },
    { name: "Timetable", path: "/timetable", icon: <Calendar size={20} /> },
    { name: "Approvals", path: "/approvals", icon: <CheckSquare size={20} /> },
  ];

  return (
    <div className="flex">
      {/* Sidebar */}
      <div
        className={`${
          open ? "w-64" : "w-20"
        } bg-blue-800 text-white min-h-screen p-4 transition-all duration-300`}
      >
        {/* Toggle Button */}
        <button
          onClick={() => setOpen(!open)}
          className="text-white mb-6 focus:outline-none"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* App Name */}
        {open && <h1 className="text-2xl font-bold mb-6">SmartClassroom</h1>}

        {/* Menu Items */}
        <ul className="space-y-4">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition ${
                  location.pathname === item.path
                    ? "bg-blue-600"
                    : "hover:bg-blue-700"
                }`}
              >
                {item.icon}
                {open && <span>{item.name}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Page Content Wrapper */}
      <div className="flex-1 p-6">
        {/* Is jagah par tum apna main content render karoge */}
      </div>
    </div>
  );
};

export default Sidebar;
