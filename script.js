let tasks = [];
let currentFilter = 'all';

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const clearCompleted = document.getElementById('clearCompleted');
const filterButtons = document.querySelectorAll('.filter-btn');

function addTask() {
  const text = taskInput.value.trim();
  if (text === '') return;

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false
  };

  tasks.push(newTask);
  taskInput.value = '';
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(function(task) {
    if (task.id === id) {
      task.completed = !task.completed;
    }
    return task;
  });
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(function(task) {
    return task.id !== id;
  });
  renderTasks();
}

function getFilteredTasks() {
  if (currentFilter === 'active') {
    return tasks.filter(function(task) { return !task.completed; });
  } else if (currentFilter === 'completed') {
    return tasks.filter(function(task) { return task.completed; });
  }
  return tasks;
}

function renderTasks() {
  const filteredTasks = getFilteredTasks();
  taskList.innerHTML = '';

  if (filteredTasks.length === 0) {
    taskList.innerHTML = '<li class="empty-state">No tasks here</li>';
  } else {
    filteredTasks.forEach(function(task) {
      const li = document.createElement('li');
      li.className = 'task-item' + (task.completed ? ' completed' : '');

      li.innerHTML = `
        <input type="checkbox" ${task.completed ? 'checked' : ''}>
        <span class="task-text">${task.text}</span>
        <button class="delete-btn">✕</button>
      `;

      const checkbox = li.querySelector('input[type="checkbox"]');
      checkbox.addEventListener('change', function() {
        toggleTask(task.id);
      });

      const delBtn = li.querySelector('.delete-btn');
      delBtn.addEventListener('click', function() {
        deleteTask(task.id);
      });

      taskList.appendChild(li);
    });
  }

  const activeCount = tasks.filter(function(task) { return !task.completed; }).length;
  taskCount.textContent = activeCount + ' task' + (activeCount !== 1 ? 's' : '') + ' left';
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    addTask();
  }
});

filterButtons.forEach(function(btn) {
  btn.addEventListener('click', function() {
    filterButtons.forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

clearCompleted.addEventListener('click', function() {
  tasks = tasks.filter(function(task) { return !task.completed; });
  renderTasks();
});

renderTasks();