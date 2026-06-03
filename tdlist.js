// todo.js - Todo List using createElement, appendChild, and localStorage

// Create and inject CSS using createElement
function createStyles() {
  const style = document.createElement('style');
  style.textContent = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
    }

    .todo-container {
      background: white;
      border-radius: 15px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
      width: 100%;
      max-width: 500px;
      padding: 30px;
    }

    h1 {
      text-align: center;
      color: #333;
      margin-bottom: 30px;
      font-size: 2rem;
    }

    .input-section {
      display: flex;
      gap: 10px;
      margin-bottom: 25px;
    }

    #todoInput {
      flex: 1;
      padding: 12px 15px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s;
    }

    #todoInput:focus {
      outline: none;
      border-color: #667eea;
    }

    #addBtn {
      padding: 12px 25px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      cursor: pointer;
      transition: background 0.3s;
    }

    #addBtn:hover {
      background: #5568d3;
    }

    .todo-list {
      list-style: none;
      max-height: 400px;
      overflow-y: auto;
    }

    .todo-item {
      display: flex;
      align-items: center;
      padding: 15px;
      background: #f8f9fa;
      border-radius: 8px;
      margin-bottom: 10px;
      transition: all 0.3s;
    }

    .todo-item:hover {
      background: #e9ecef;
      transform: translateX(5px);
    }

    .todo-item.completed {
      opacity: 0.6;
    }

    .todo-item.completed .todo-text {
      text-decoration: line-through;
      color: #888;
    }

    .todo-checkbox {
      width: 20px;
      height: 20px;
      margin-right: 15px;
      cursor: pointer;
    }

    .todo-text {
      flex: 1;
      font-size: 1rem;
      color: #333;
    }

    .delete-btn {
      padding: 8px 15px;
      background: #e74c3c;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 0.9rem;
      transition: background 0.3s;
    }

    .delete-btn:hover {
      background: #c0392b;
    }

    .empty-message {
      text-align: center;
      color: #888;
      padding: 30px;
      font-size: 1.1rem;
    }

    .stats {
      margin-top: 20px;
      padding-top: 20px;
      border-top: 2px solid #e0e0e0;
      display: flex;
      justify-content: space-between;
      color: #666;
      font-size: 0.9rem;
    }
  `;
  document.head.appendChild(style);
}

// Create HTML elements using createElement and appendChild
function createHTML() {
    const container = document.createElement('div');
    container.className = 'todo-container';
    container.style.background = 'white';
    container.style.borderRadius = '15px';
    container.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.2)';
    container.style.width = '100%';
    container.style.maxWidth = '500px';
    container.style.padding = '30px';

    const h1 = document.createElement('h1');
    h1.textContent = '📝 Todo List';
    h1.style.textAlign = 'center';
    h1.style.color = '#333';

  const inputSection = document.createElement('div');
  inputSection.className = 'input-section';

  const todoInput = document.createElement('input');
  todoInput.type = 'text';
  todoInput.id = 'todoInput';
  todoInput.placeholder = 'Add a new todo...';

  const addBtn = document.createElement('button');
  addBtn.id = 'addBtn';
  addBtn.textContent = 'Add';

  inputSection.appendChild(todoInput);
  inputSection.appendChild(addBtn);

  const todoList = document.createElement('ul');
  todoList.className = 'todo-list';
  todoList.id = 'todoList';

  const stats = document.createElement('div');
  stats.className = 'stats';

  const totalTasks = document.createElement('span');
  totalTasks.id = 'totalTasks';
  totalTasks.textContent = 'Total: 0';

  const completedTasks = document.createElement('span');
  completedTasks.id = 'completedTasks';
  completedTasks.textContent = 'Completed: 0';

  stats.appendChild(totalTasks);
  stats.appendChild(completedTasks);

  container.appendChild(h1);
  container.appendChild(inputSection);
  container.appendChild(todoList);
  container.appendChild(stats);

  document.body.appendChild(container);
}

// Load todos from localStorage
function loadTodos() {
  const todos = localStorage.getItem('todos');
  return todos ? JSON.parse(todos) : [];
}

// Save todos to localStorage
function saveTodos(todos) {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// Initialize the app
function init() {
  createStyles();
  createHTML();

  const todoInput = document.getElementById('todoInput');
  const addBtn = document.getElementById('addBtn');
  const todoList = document.getElementById('todoList');
  const totalTasks = document.getElementById('totalTasks');
  const completedTasks = document.getElementById('completedTasks');

  let todos = loadTodos();

  // Create todo item element using createElement
  function createTodoElement(todo) {
    const li = document.createElement('li');
    li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
    li.dataset.id = todo.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';
    checkbox.checked = todo.completed;

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';

    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(deleteBtn);

    return li;
  }

  // Add todo function
  function addTodo() {
    const text = todoInput.value.trim();
    if (text === '') return;

    const todo = {
      id: Date.now(),
      text: text,
      completed: false
    };

    todos.push(todo);
    saveTodos(todos);
    renderTodos();
    todoInput.value = '';
    todoInput.focus();
  }

  // Delete todo function
  function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos(todos);
    renderTodos();
  }

  // Toggle todo completion
  function toggleComplete(id) {
    todos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveTodos(todos);
    renderTodos();
  }

  // Render todos using createElement and appendChild
  function renderTodos() {
    todoList.innerHTML = '';

    if (todos.length === 0) {
      const emptyMsg = document.createElement('li');
      emptyMsg.className = 'empty-message';
      emptyMsg.textContent = 'No todos yet. Add one above!';
      todoList.appendChild(emptyMsg);
    } else {
      todos.forEach(todo => {
        const li = createTodoElement(todo);

        const checkbox = li.querySelector('.todo-checkbox');
        const deleteBtn = li.querySelector('.delete-btn');

        checkbox.addEventListener('change', () => toggleComplete(todo.id));
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

        todoList.appendChild(li);
      });
    }

    updateStats();
  }

  // Update statistics
  function updateStats() {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;

    totalTasks.textContent = `Total: ${total}`;
    completedTasks.textContent = `Completed: ${completed}`;
  }

  // Event listeners
  addBtn.addEventListener('click', addTodo);

  todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  });

  // Initial render
  renderTodos();
}

// Start the app when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}