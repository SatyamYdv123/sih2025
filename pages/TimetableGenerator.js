import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import TimetableForm from "../components/TimetableForm";
import TimetableTable from "../components/TimetableTable";
import { useState } from "react";

export default function TimetableGenerator() {
  const [timetable, setTimetable] = useState(null);

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar title="Timetable Generator" />
        <div className="p-6">
          <TimetableForm onGenerate={setTimetable} />
          {timetable && <TimetableTable data={timetable} />}
        </div>
      </div>
    </div>
  );
}
