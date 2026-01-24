const taskList = document.getElementById("taskList");
let currentFilter = "All";

document.addEventListener("DOMContentLoaded", renderTasks);

function addTask() {
  const text = taskInput.value.trim();
  const category = document.getElementById("category").value;
  const priority = document.getElementById("priority").value;
  const date = document.getElementById("date").value;

  if (text === "") {
    alert("✨ Please enter a task!");
    return;
  }

  const task = {
    text,
    category,
    priority,
    date,
    completed: false
  };

  const tasks = getTasks();
  tasks.push(task);
  saveTasks(tasks);
  taskInput.value = "";
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";
  const tasks = getTasks();

  tasks.forEach((task, index) => {
    if (currentFilter !== "All" && task.category !== currentFilter) return;

    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""}>
        <div class="task-info">
          <strong>🧁 ${task.text}</strong><br>
          <small>${task.category} | ${task.priority} | ${task.date}</small>
        </div>
      </div>

      <div class="actions">
        <i class="fa-solid fa-pen"></i>
        <i class="fa-solid fa-trash"></i>
      </div>
    `;

    /* ✔️ CHECKBOX LOGIC */
    li.querySelector(".checkbox").addEventListener("change", () => {
      task.completed = !task.completed;
      saveTasks(tasks);
      renderTasks();
    });

    li.querySelector(".fa-trash").onclick = () => {
      tasks.splice(index, 1);
      saveTasks(tasks);
      renderTasks();
    };

    li.querySelector(".fa-pen").onclick = () => {
      const newText = prompt("Edit your task:", task.text);
      if (newText) {
        task.text = newText;
        saveTasks(tasks);
        renderTasks();
      }
    };

    taskList.appendChild(li);
  });
}

function filterTasks(category, button) {
  currentFilter = category;
  document.querySelectorAll(".tab").forEach(tab => tab.classList.remove("active"));
  button.classList.add("active");
  renderTasks();
}

function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
