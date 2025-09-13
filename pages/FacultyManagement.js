import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function FacultyManagement() {
  const [faculties, setFaculties] = useState([]);
  const [name, setName] = useState("");

  const addFaculty = () => {
    if (name.trim() !== "") {
      setFaculties([...faculties, name]);
      setName("");
    }
  };

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar title="Faculty Management" />
        <div className="p-6">
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Faculty Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-2 rounded flex-1"
            />
            <button
              onClick={addFaculty}
              className="bg-blue-600 text-white px-4 rounded"
            >
              Add
            </button>
          </div>
          <ul className="list-disc ml-6">
            {faculties.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
