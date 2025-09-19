// Create and add CSS styles
const style = document.createElement('style');
style.textContent = `
  body {
    font-family: Arial, sans-serif;
    max-width: 700px;
    margin: 20px auto;
    padding: 10px;
    background: #fafafa;
  }
  h2 {
    text-align: center;
  }
  #container {
    display: flex;
    gap: 20px;
  }
  #inputDiv, #listDiv {
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 10px #ccc;
    flex: 1;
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
    font-size: 1rem;
    border: 1px solid #ccc;
    border-radius: 5px;
    resize: vertical;
  }
  textarea {
    min-height: 60px;
  }
  button {
    margin-top: 15px;
    padding: 10px 16px;
    border: none;
    background-color: #007bff;
    color: white;
    font-size: 1rem;
    border-radius: 6px;
    cursor: pointer;
  }
  button:disabled {
    background-color: #888;
    cursor: not-allowed;
  }
  ul {
    list-style: none;
    padding-left: 0;
  }
  li {
    padding: 12px 15px;
    margin-bottom: 12px;
    background: #f0f0f0;
    border-radius: 6px;
    position: relative;
  }
  .task-title {
    font-weight: bold;
  }
  .task-desc {
    margin-top: 6px;
  }
  .btn-group {
    position: absolute;
    top: 12px;
    right: 15px;
  }
  .btn-group button {
    background: transparent;
    border: none;
    color: #007bff;
    font-weight: bold;
    margin-left: 8px;
    cursor: pointer;
  }
  .btn-group button.delete {
    color: #d11a2a;
  }
  .btn-group button:hover {
    text-decoration: underline;
  }
`;

document.head.appendChild(style);

// Create container div
const container = document.createElement('div');
container.id = 'container';

// Create input div
const inputDiv = document.createElement('div');
inputDiv.id = 'inputDiv';

const inputTitle = document.createElement('h2');
inputTitle.textContent = "Add New Task";

const titleLabel = document.createElement('label');
titleLabel.textContent = "Title:";

const titleInput = document.createElement('input');
titleInput.type = 'text';

const descLabel = document.createElement('label');
descLabel.textContent = "Description:";

const descInput = document.createElement('textarea');

const addButton = document.createElement('button');
addButton.textContent = "Add Task";
addButton.disabled = true;

// Enable button only when title is not empty
titleInput.addEventListener('input', () => {
  addButton.disabled = titleInput.value.trim() === '';
});

// Append all to inputDiv
inputDiv.appendChild(inputTitle);
inputDiv.appendChild(titleLabel);
inputDiv.appendChild(titleInput);
inputDiv.appendChild(descLabel);
inputDiv.appendChild(descInput);
inputDiv.appendChild(addButton);

// Create list div
const listDiv = document.createElement('div');
listDiv.id = 'listDiv';

const listTitle = document.createElement('h2');
listTitle.textContent = "Task List";

const taskList = document.createElement('ul');
listDiv.appendChild(listTitle);
listDiv.appendChild(taskList);

// Append inputDiv and listDiv to container
container.appendChild(inputDiv);
container.appendChild(listDiv);

// Append container to body
document.body.appendChild(container);

// Task array to store tasks
let tasks = [];

// Utility to render tasks
function renderTasks() {
  taskList.innerHTML = '';
  
  tasks.forEach((task, index) => {
    const li = document.createElement('li');

    // Title and Description elements
    const titleSpan = document.createElement('span');
    titleSpan.className = 'task-title';
    titleSpan.textContent = task.title;

    const descSpan = document.createElement('span');
    descSpan.className = 'task-desc';
    descSpan.textContent = task.description;

    li.appendChild(titleSpan);
    li.appendChild(descSpan);

    // Edit and Delete buttons
    const btnGroup = document.createElement('div');
    btnGroup.className = 'btn-group';

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => editTask(index));

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete';
    deleteBtn.addEventListener('click', () => deleteTask(index));

    btnGroup.appendChild(editBtn);
    btnGroup.appendChild(deleteBtn);

    li.appendChild(btnGroup);

    taskList.appendChild(li);
  });
}

// Add task handler
addButton.addEventListener('click', () => {
  const title = titleInput.value.trim();
  const description = descInput.value.trim();

  if (title === '') return; // Do not allow empty title

  tasks.push({ title, description });
  renderTasks();

  // Clear inputs
  titleInput.value = '';
  descInput.value = '';
  addButton.disabled = true;
});

// Edit task logic
function editTask(index) {
  const li = taskList.children[index];
  const task = tasks[index];

  const titleSpan = li.querySelector('.task-title');
  const descSpan = li.querySelector('.task-desc');
  const btnGroup = li.querySelector('.btn-group');
  const editBtn = btnGroup.querySelector('button');

  if (editBtn.textContent === "Edit") {
    // Change to editable inputs
    const titleInputEdit = document.createElement('input');
    titleInputEdit.type = 'text';
    titleInputEdit.value = task.title;
    titleInputEdit.style.width = '60%';

    const descInputEdit = document.createElement('textarea');
    descInputEdit.value = task.description;
    descInputEdit.style.width = '100%';
    descInputEdit.style.marginTop = '6px';

    li.insertBefore(titleInputEdit, titleSpan);
    li.insertBefore(descInputEdit, descSpan);

    li.removeChild(titleSpan);
    li.removeChild(descSpan);

    editBtn.textContent = "Save";
  } else {
    // Save edits
    const titleInputEdit = li.querySelector('input[type=text]');
    const descInputEdit = li.querySelector('textarea');

    const newTitle = titleInputEdit.value.trim();
    const newDesc = descInputEdit.value.trim();

    if (newTitle === '') {
      alert("Title can't be empty.");
      return;
    }

    tasks[index] = { title: newTitle, description: newDesc };
    renderTasks();
  }
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Init empty list
renderTasks();
