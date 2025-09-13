import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function ClassroomManagement() {
  const [rooms, setRooms] = useState([]);
  const [room, setRoom] = useState("");

  const addRoom = () => {
    if (room.trim() !== "") {
      setRooms([...rooms, room]);
      setRoom("");
    }
  };

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar title="Classroom Management" />
        <div className="p-6">
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Classroom"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              className="border p-2 rounded flex-1"
            />
            <button
              onClick={addRoom}
              className="bg-blue-600 text-white px-4 rounded"
            >
              Add
            </button>
          </div>
          <ul className="list-disc ml-6">
            {rooms.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
