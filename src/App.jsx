import { useEffect, useState } from 'react'
import ExpenseForm from './components/ExpenseForm.jsx'
import ExpenseTable from './components/ExpenseTable.jsx'
import { fetchExpenses as loadExpenses, addExpense } from './services/expenseService.js'
import './styles/App.css'

function App() {
  const [expenses, setExpenses] = useState([])
  const [formData, setFormData] = useState({
    amount: '', category: '', description: '', date: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [sortOrder, setSortOrder] = useState('desc');

  const loadData = async (category = '', sort = 'desc') => {
    setLoading(true)
    setError('')

    try {
      const data = await loadExpenses(category)
      setExpenses(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData(selectedCategory)
  }, [selectedCategory, sortOrder])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await addExpense(formData)
      setFormData({ amount: '', category: '', description: '', date: '' })
      await loadData(selectedCategory)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const categories = [...new Set(expenses.map(exp => exp.category))]

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-600 mb-8">Expense Tracker</h1>
        {error && (
          <div className="mb-4 rounded border border-red-300 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}
        <ExpenseForm formData={formData} onChange={setFormData} onSubmit={handleSubmit} />

        {/* Filter Section */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <label htmlFor="category-filter" className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Category
          </label>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {/*Added Date Sort Filter */}
          <div>
            <label htmlFor="date-sort" className="block text-sm font-medium text-gray-700 mb-2 mt-2">
              Sort by Date
            </label>
            <select
              id="date-sort"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border p-2 rounded w-full"
            >
              <option value="desc">Newest First</option>
              <option value="asc">Oldest First</option>
            </select>
          </div>
        </div>

       

        {loading ? (
          <div className="rounded-lg bg-white p-6 text-center text-gray-600 shadow-md">Loading expenses...</div>
        ) : (
          <ExpenseTable expenses={expenses} />
        )}
      </div>
    </div>
  )
}
export default App
