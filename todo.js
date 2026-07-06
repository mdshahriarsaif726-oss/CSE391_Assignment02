// To-Do List
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// Load tasks from localStorage
function loadTasks() {
  const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  storedTasks.forEach(function (task) {
    createTaskElement(task.text, task.completed);
  });
}

// Save tasks to localStorage
function saveTasks() {
  const tasks = [];
  const taskItems = taskList.querySelectorAll("li");

  taskItems.forEach(function (item) {
    const checkbox = item.querySelector("input[type='checkbox']");
    const text = item.querySelector("span").textContent;
    tasks.push({ text: text, completed: checkbox.checked });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function createTaskElement(text, completed) {
  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;

  const span = document.createElement("span");
  span.textContent = text;
  if (completed) {
    span.classList.add("completed");
  }

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  checkbox.addEventListener("change", function () {
    span.classList.toggle("completed", checkbox.checked);
    saveTasks();
  });

  deleteBtn.addEventListener("click", function () {
    li.remove();
    saveTasks();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    return;
  }

  createTaskElement(taskText, false);
  saveTasks();
  taskInput.value = "";
}

addBtn.addEventListener("click", addTask);
loadTasks();