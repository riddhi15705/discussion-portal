// Create style element and add CSS
const style = document.createElement('style');
style.textContent = `
  body {
    font-family: Arial, sans-serif;
    max-width: 400px;
    margin: 40px auto;
    padding: 10px;
    background: #f4f7f8;
  }
  h2 {
    text-align: center;
  }
  #taskInput {
    width: 70%;
    padding: 10px;
    font-size: 1rem;
    border: 1px solid #ccc;
    border-radius: 4px;
    outline: none;
  }
  #addBtn {
    padding: 10px 15px;
    font-size: 1rem;
    border: none;
    background-color: #007bff;
    color: white;
    border-radius: 4px;
    cursor: pointer;
    margin-left: 10px;
  }
  #addBtn:hover {
    background-color: #0056b3;
  }
  ul {
    list-style-type: none;
    padding-left: 0;
    margin-top: 20px;
  }
  li {
    background: white;
    margin-bottom: 8px;
    padding: 12px 15px;
    border-radius: 4px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border: 1px solid #ddd;
  }
  li.completed {
    text-decoration: line-through;
    color: #888;
  }
  .deleteBtn {
    background: transparent;
    border: none;
    color: #d11a2a;
    font-weight: bold;
    cursor: pointer;
    font-size: 1.2rem;
  }
`;

// Append the style to head
document.head.appendChild(style);

// Create main elements
const container = document.createElement('div');

const title = document.createElement('h2');
title.textContent = 'To-Do List';

const input = document.createElement('input');
input.type = 'text';
input.id = 'taskInput';
input.placeholder = 'Add new task...';

const addBtn = document.createElement('button');
addBtn.id = 'addBtn';
addBtn.textContent = 'Add';

const taskList = document.createElement('ul');

// Append all elements to container
container.appendChild(title);
container.appendChild(input);
container.appendChild(addBtn);
container.appendChild(taskList);

// Append container to body
document.body.appendChild(container);

// Add task function
function addTask() {
  const taskText = input.value.trim();
  if (taskText === '') return;

  const li = document.createElement('li');
  li.textContent = taskText;

  // Add delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '×';
  deleteBtn.className = 'deleteBtn';
  li.appendChild(deleteBtn);

  // Toggle completed on li click except delete button
  li.addEventListener('click', function(e) {
    if (e.target !== deleteBtn) {
      li.classList.toggle('completed');
    }
  });

  // Delete task on delete button click
  deleteBtn.addEventListener('click', function() {
    taskList.removeChild(li);
  });

  taskList.appendChild(li);
  input.value = '';
  input.focus();
}

// Event listener for add button
addBtn.addEventListener('click', addTask);

// Allow enter key to add task
input.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    addTask();
  }
});
