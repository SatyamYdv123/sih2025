import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import FacultyManagement from "./pages/FacultyManagement";
import ClassroomManagement from "./pages/ClassroomManagement";
import TimetableGenerator from "./pages/TimetableGenerator";
import Approvals from "./pages/Approvals";



function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
       <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/faculty" element={<FacultyManagement />} />
      <Route path="/classrooms" element={<ClassroomManagement />} />
      <Route path="/timetable" element={<TimetableGenerator />} />
      <Route path="/approvals" element={<Approvals />} />
    </Routes>
  );
}

export default App;


