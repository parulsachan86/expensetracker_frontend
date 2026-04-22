const API_URL = "http://localhost:8080/api/expense";

export async function fetchExpenses(category = "", sort = "desc") {
  // Create a URL object to handle parameters cleanly
  const url = new URL(API_URL);

  // Add category if it exists
  if (category) {
    url.searchParams.append("category", category);
  }

  // Add the sort parameter (backend logic)
  url.searchParams.append("sort", sort);

  const response = await fetch(url.toString());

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
