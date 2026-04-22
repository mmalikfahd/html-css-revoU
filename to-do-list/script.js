let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");

// Render
function renderTasks() {
  taskList.innerHTML = "";

  // 🔃 Sort: yang belum selesai di atas
  tasks.sort((a, b) => a.done - b.done);

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const left = document.createElement("div");
    left.className = "left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    checkbox.onchange = () => {
      task.done = !task.done;
      saveTasks();
    };

    const text = document.createElement("span");
    text.textContent = task.text;

    if (task.done) text.classList.add("done");

    // ✏️ Edit (double click)
    text.ondblclick = () => {
      const newText = prompt("Edit task:", task.text);
      if (!newText) return;

      // 🚫 Prevent duplicate saat edit
      const exists = tasks.some(t => t.text.toLowerCase() === newText.toLowerCase());
      if (exists) {
        alert("Task already exists!");
        return;
      }

      task.text = newText;
      saveTasks();
    };

    left.appendChild(checkbox);
    left.appendChild(text);

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete";

    delBtn.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
    };

    li.appendChild(left);
    li.appendChild(delBtn);

    taskList.appendChild(li);
  });
}

// Add
function addTask() {
  const input = document.getElementById("taskInput");
  const value = input.value.trim();

  if (!value) return;

  // 🚫 Prevent duplicate
  const exists = tasks.some(t => t.text.toLowerCase() === value.toLowerCase());
  if (exists) {
    alert("Task already exists!");
    return;
  }

  tasks.push({ text: value, done: false });
  input.value = "";
  saveTasks();
}

// Save
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Init
renderTasks();