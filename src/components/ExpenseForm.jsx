export default function ExpenseForm({ formData, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8 grid grid-cols-2 gap-4">
      <input
        type="number"
        placeholder="Amount"
        className="border p-2 rounded"
        value={formData.amount}
        onChange={(e) => onChange({ ...formData, amount: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Category"
        className="border p-2 rounded"
        value={formData.category}
        onChange={(e) => onChange({ ...formData, category: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Description"
        className="border p-2 rounded"
        value={formData.description}
        onChange={(e) => onChange({ ...formData, description: e.target.value })}
      />
      <input
        type="date"
        className="border p-2 rounded"
        value={formData.date}
        onChange={(e) => onChange({ ...formData, date: e.target.value })}
        required
      />
      <button className="col-span-2 bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition">
        Add Expense
      </button>
    </form>
  )
}
