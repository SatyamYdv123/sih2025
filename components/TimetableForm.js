import { useState } from "react";

export default function TimetableForm({ onGenerate }) {
  const [classrooms, setClassrooms] = useState("");
  const [batches, setBatches] = useState("");
  const [numSubjects, setNumSubjects] = useState("");
  const [subjects, setSubjects] = useState("");
  const [maxClassesPerDay, setMaxClassesPerDay] = useState("");
  const [classesPerSubject, setClassesPerSubject] = useState("");
  const [faculties, setFaculties] = useState("");
  const [avgLeaves, setAvgLeaves] = useState("");
  const [specialClasses, setSpecialClasses] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Convert comma separated subjects to array
    const subjectList = subjects.split(",").map((s) => s.trim());
    const specialClassList = specialClasses.split(",").map((s) => s.trim());

    // For demo, generate dummy timetable
    const dummyTimetable = [
      {
        day: "Monday",
        time: "10:00 - 11:00",
        subject: subjectList[0] || "Math",
        faculty: faculties || "Dr. A",
        room: "Room 1",
      },
      {
        day: "Tuesday",
        time: "11:00 - 12:00",
        subject: subjectList[1] || "Physics",
        faculty: faculties || "Dr. B",
        room: "Room 2",
      },
    ];

    onGenerate(dummyTimetable);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md p-6 rounded mb-6 space-y-4">
      <h2 className="text-lg font-semibold mb-4">Generate Timetable</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 text-gray-600">Number of Classrooms</label>
          <input
            type="number"
            value={classrooms}
            onChange={(e) => setClassrooms(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-600">Number of Batches</label>
          <input
            type="number"
            value={batches}
            onChange={(e) => setBatches(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-600">Number of Subjects</label>
          <input
            type="number"
            value={numSubjects}
            onChange={(e) => setNumSubjects(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-600">Names of Subjects (comma separated)</label>
          <input
            type="text"
            value={subjects}
            onChange={(e) => setSubjects(e.target.value)}
            placeholder="Math, Physics, Chemistry"
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-600">Max Classes per Day</label>
          <input
            type="number"
            value={maxClassesPerDay}
            onChange={(e) => setMaxClassesPerDay(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-600">Classes per Subject per Week/Day</label>
          <input
            type="text"
            value={classesPerSubject}
            onChange={(e) => setClassesPerSubject(e.target.value)}
            placeholder="2/week or 1/day"
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-600">Available Faculties for Subjects</label>
          <input
            type="text"
            value={faculties}
            onChange={(e) => setFaculties(e.target.value)}
            placeholder="Dr. A, Dr. B"
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-600">Average Leaves per Faculty (per month)</label>
          <input
            type="number"
            value={avgLeaves}
            onChange={(e) => setAvgLeaves(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block mb-1 text-gray-600">Special Classes with Fixed Slots (comma separated)</label>
          <input
            type="text"
            value={specialClasses}
            onChange={(e) => setSpecialClasses(e.target.value)}
            placeholder="Math Lab, Physics Lab"
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Generate Timetable
      </button>
    </form>
  );
}
