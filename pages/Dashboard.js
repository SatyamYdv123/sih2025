import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar"; // corrected typo
import { Users, School, Calendar, CheckSquare } from "lucide-react";

export default function Dashboard() {
  // Dummy stats
  const stats = [
    { name: "Faculties", value: 0, icon: <Users size={24} className="text-white" />, color: "bg-blue-600" },
    { name: "Classrooms", value: 0, icon: <School size={24} className="text-white" />, color: "bg-green-600" },
    { name: "Timetables", value: 0, icon: <Calendar size={24} className="text-white" />, color: "bg-purple-600" },
    { name: "Pending Approvals", value: 0, icon: <CheckSquare size={24} className="text-white" />, color: "bg-red-600" },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar title="Dashboard" />

        <div className="p-6">
          {/* Welcome */}
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome to Smart Scheduler</h2>
          <p className="text-gray-600 mb-6">Manage timetables, classrooms, faculties, and approvals from here.</p>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center p-4 bg-white rounded-lg shadow hover:shadow-lg transition">
                <div className={`p-3 rounded-full ${stat.color} mr-4`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-gray-500">{stat.name}</p>
                  <p className="text-xl font-semibold">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Links / Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <a href="/faculty" className="p-4 bg-blue-100 hover:bg-blue-200 rounded-lg text-center transition">
              <p className="font-semibold text-blue-800">Manage Faculties</p>
            </a>
            <a href="/classrooms" className="p-4 bg-green-100 hover:bg-green-200 rounded-lg text-center transition">
              <p className="font-semibold text-green-800">Manage Classrooms</p>
            </a>
            <a href="/timetable" className="p-4 bg-purple-100 hover:bg-purple-200 rounded-lg text-center transition">
              <p className="font-semibold text-purple-800">Generate Timetable</p>
            </a>
            <a href="/approvals" className="p-4 bg-red-100 hover:bg-red-200 rounded-lg text-center transition">
              <p className="font-semibold text-red-800">View Approvals</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
