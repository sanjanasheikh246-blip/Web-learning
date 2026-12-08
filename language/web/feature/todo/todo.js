const TODO_URL = 'https://jsonplaceholder.typicode.com/todos';

async function fetchTodos() {
  const response = await fetch(TODO_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch todos: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return normalizeTodos(data);
}

function buildCardElement(template, todo) {
  const fragment = template.content.cloneNode(true);
  const card = fragment.querySelector(".card");
  const titleEl = fragment.querySelector(".card-title");
  const compltedEl = fragment.querySelector(".card-completed");
  const numberEl = fragment.querySelector(".card-number");
  const userIdEl = fragment.querySelector(".card-user-id");

  titleEl.textContent = todo.title;
  compltedEl.textContent = todo.completed;
  numberEl.textContent = `#${todo.id}`;
  userIdEl.textContent = `User: ${todo.userId}`;

  if (todo.completed) {
    card.classList.add("is-completed");
  }

  return card;
}


function normalizeTodos(data) {
  if (!Array.isArray(data)) {
    throw new Error("Expected todos response to be an array");
  }

  return data.map((item) => ({
    id: Number(item.id),
    userId: Number(item.userId),
    title: typeof item.title === "string" ? item.title : "Untitled",
    completed: Boolean(item.completed) == false ? 'Completed':'Not completed',
  }));
}


async function renderTodoList(containerId = "todo-list") {
  const container = document.getElementById(containerId);
  const template = document.getElementById("todo-card-template");

  if (!container || !template) return;

  try {
    const todos = await fetchTodos();
    container.innerHTML = "";

    todos.forEach((todo) => {
      const card = buildCardElement(template, todo);
      container.appendChild(card);
    });
  } catch (error) {
    console.error("Failed to render todos:", error);
    container.innerHTML = "<p>Could not load todos.</p>";
  }
}

renderTodoList("todo-list");