const API_URL = "http://localhost:8080/api/expense";

export async function fetchExpenses(category = "") {
  const url = category
    ? `${API_URL}?category=${encodeURIComponent(category)}`
    : API_URL;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Error fetching expenses");
  }
  return response.json();
}

export async function addExpense(expense) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expense),
  });

  if (!response.ok) {
    throw new Error("Error adding expense");
  }

  return response.json();
}
