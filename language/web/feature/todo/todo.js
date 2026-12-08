const todoList = [
  {
    id: 1,
    userId: 1,
    title: "Finish HTML & CSS layout",
    completed: false,
  },
  {
    id: 2,
    userId: 1,
    title: "Separate card UI and styles",
    completed: true,
  },
  {
    id: 3,
    userId: 1,
    title: "Wire up add and delete actions",
    completed: false,
  },
];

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

function renderTodoList(containerId = "todo-list") {
  const container = document.getElementById(containerId);
  const template = document.getElementById("todo-card-template");

  if (!container || !template) return;

  container.innerHTML = "";

  todoList.forEach((todo) => {
    const card = buildCardElement(template, todo);
    container.appendChild(card);
  });
}


renderTodoList("todo-list");