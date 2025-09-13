export default function TimetableTable({ data }) {
  return (
    <table className="w-full border-collapse border border-gray-300 bg-white shadow-md rounded">
      <thead>
        <tr className="bg-blue-100">
          <th className="border p-2">Day</th>
          <th className="border p-2">Time</th>
          <th className="border p-2">Subject</th>
          <th className="border p-2">Faculty</th>
          <th className="border p-2">Room</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index} className="text-center">
            <td className="border p-2">{row.day}</td>
            <td className="border p-2">{row.time}</td>
            <td className="border p-2">{row.subject}</td>
            <td className="border p-2">{row.faculty}</td>
            <td className="border p-2">{row.room}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
