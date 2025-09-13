import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function Approvals() {
  const [pending, setPending] = useState([
    "CSE Timetable",
    "ECE Timetable",
    "CSE AI Timetable",
  ]);

  const approve = (item) => {
    alert(item + " Approved ✅");
    setPending(pending.filter((p) => p !== item));
  };

  const reject = (item) => {
    alert(item + " Rejected ❌");
    setPending(pending.filter((p) => p !== item));
  };

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar title="Approvals" />
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-4">Pending Timetables</h2>
          {pending.length === 0 ? (
            <p>No pending approvals </p>
          ) : (
            <ul className="space-y-3">
              {pending.map((item, i) => (
                <li
                  key={i}
                  className="flex justify-between bg-white shadow p-3 rounded"
                >
                  <span>{item}</span>
                  <div className="space-x-2">
                    <button
                      onClick={() => approve(item)}
                      className="bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => reject(item)}
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Reject
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
