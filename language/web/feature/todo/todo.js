const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

async function fetchTodos(url = API_URL) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const todos = await response.json();
    return todos;
  } catch (error) {
    console.error("Failed to fetch todos:", error);
    return my_todos; // Fallback to local mock data
  }
}

async function initTodos() {
  const container = document.getElementById("todo-list");
  if (container) {
    container.innerHTML = "<p>Loading todos...</p>";
  }

  const todos = await fetchTodos();
  renderTodoList("todo-list", todos);
}

initTodos();