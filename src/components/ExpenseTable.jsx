export default function ExpenseTable({ expenses }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="p-4">Date</th>
            <th className="p-4">Category</th>
            <th className="p-4">Amount</th>
            <th className="p-4">Description</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((exp) => (
            <tr key={exp.id} className="border-b hover:bg-gray-50">
              <td className="p-4">{exp.date}</td>
              <td className="p-4 font-medium">{exp.category}</td>
              <td className="p-4 text-red-600">${exp.amount}</td>
              <td className="p-4 text-gray-500">{exp.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
