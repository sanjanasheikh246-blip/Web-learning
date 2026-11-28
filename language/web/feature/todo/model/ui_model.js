const my_todos = [
    {
        "userId": 1,
        "id": 1,
        "title": "delectus aut autem",
        "completed": false
    },
    {
        "userId": 1,
        "id": 2,
        "title": "quis ut nam facilis et officia qui",
        "completed": false
    },
    {
        "userId": 1,
        "id": 3,
        "title": "fugiat veniam minus",
        "completed": false
    },
    {
        "userId": 1,
        "id": 4,
        "title": "et porro tempora",
        "completed": true
    }
]; 
const container = document.getElementById('todo-container');
const addTodoButton = document.getElementById('add-todo-btn');
const todoDialog = document.getElementById('todo-dialog');
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const cancelBtn = document.getElementById('cancel-btn');
const viewDialog = document.getElementById('view-dialog');
const viewTodoText = document.getElementById('view-todo-text');
const closeViewBtn = document.getElementById('close-view-btn'); 
function renderTodoList() {
    // Create the list element
    const ul = document.createElement('ul');
    ul.className = 'todo-list';

    // Loop through the items and generate HTML
    my_todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.dataset.index = index;

        const id = `task-${todo.id ?? index + 1}`;
        const checkedAttr = todo.completed ? 'checked' : '';               