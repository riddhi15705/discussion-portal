// Create the HTML structure
document.body.innerHTML = `
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 20px;
      background: #f4f4f4;
    }
    h2 {
      text-align: center;
    }
    .todo-container {
      max-width: 400px;
      margin: 0 auto;
      background: white;
      padding: 15px;
      border-radius: 8px;
      box-shadow: 0 0 8px rgba(0,0,0,0.1);
    }
    label {
      display: block;
      margin-top: 10px;
      font-weight: bold;
    }
    input[type="text"], textarea {
      width: 100%;
      padding: 8px;
      margin-top: 5px;
      box-sizing: border-box;
      border-radius: 4px;
      border: 1px solid #ccc;
      resize: vertical;
    }
    button {
      margin-top: 15px;
      padding: 10px 20px;
      background-color: #28a745;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
    }
    button:hover {
      background-color: #218838;
    }
    ul {
      list-style: none;
      padding: 0;
      margin-top: 20px;
    }
    li {
      background: #e9ecef;
      padding: 10px;
      margin-bottom: 10px;
      border-radius: 4px;
      position: relative;
    }
    .task-title {
      font-weight: bold;
      margin-bottom: 5px;
    }
    .task-desc {
      margin-bottom: 10px;
    }
    .edit-btn, .delete-btn {
      position: absolute;
      top: 10px;
      cursor: pointer;
      background: none;
      border: none;
      font-size: 14px;
      padding: 5px 10px;
      border-radius: 4px;
    }
    .edit-btn {
      right: 60px;
      background-color: #007bff;
      color: white;
    }
    .edit-btn:hover {
      background-color: #0056b3;
    }
    .delete-btn {
      right: 10px;
      background-color: #dc3545;
      color: white;
    }
    .delete-btn:hover {
      background-color: #a71d2a;
    }
  </style>
  <div class="todo-container">
    <h2>To-Do List</h2>
    <label for="titleInput">Task Title:</label>
    <input type="text" id="titleInput" placeholder="Enter task title">
    <label for="descInput">Task Description:</label>
    <textarea id="descInput" placeholder="Enter task description"></textarea>
    <button id="addTaskBtn">Add Task</button>
    <ul id="taskList"></ul>
  </div>
`;

// Get references to DOM elements
const titleInput = document.getElementById('titleInput');
const descInput = document.getElementById('descInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

function createTaskElement(title, desc) {
  const li = document.createElement('li');

  const taskTitle = document.createElement('div');
  taskTitle.className = 'task-title';
  taskTitle.textContent = title;
  li.appendChild(taskTitle);

  const taskDesc = document.createElement('div');
  taskDesc.className = 'task-desc';
  taskDesc.textContent = desc;
  li.appendChild(taskDesc);

  const editBtn = document.createElement('button');
  editBtn.className = 'edit-btn';
  editBtn.textContent = 'Edit';
  li.appendChild(editBtn);

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = 'Delete';
  li.appendChild(deleteBtn);

  // Edit button functionality
  editBtn.onclick = function () {
    titleInput.value = taskTitle.textContent;
    descInput.value = taskDesc.textContent;
    addTaskBtn.textContent = 'Update Task';

    // Remove old event listener to avoid multiple triggers
    addTaskBtn.onclick = null;

    addTaskBtn.onclick = function () {
      if (titleInput.value.trim() === '') {
        alert('Task title cannot be empty.');
        return;
      }
      taskTitle.textContent = titleInput.value;
      taskDesc.textContent = descInput.value;
      // Reset input and button
      titleInput.value = '';
      descInput.value = '';
      addTaskBtn.textContent = 'Add Task';
      // Reset button to add new tasks
      addTaskBtn.onclick = addTask;
    };
  };

  // Delete button functionality
  deleteBtn.onclick = function () {
    taskList.removeChild(li);
  };

  return li;
}

function addTask() {
  const title = titleInput.value.trim();
  const desc = descInput.value.trim();

  if (title === '') {
    alert('Task title cannot be empty.');
    return;
  }

  const taskElement = createTaskElement(title, desc);
  taskList.appendChild(taskElement);

  // Clear inputs
  titleInput.value = '';
  descInput.value = '';
}

// Attach event handler to Add Task button
addTaskBtn.onclick = addTask;
