let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

// Save
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add Task (used in index.html)
function addTask() {
  const input = document.getElementById("taskInput");
  if (!input || !input.value.trim()) return;

  tasks.push({
    id: Date.now(),
    text: input.value,
    completed: false
  });

  input.value = "";
  save();
  render();
}

// Toggle complete
function toggle(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  save();
  render();
}

// Delete
function removeTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
  render();
}

// Filter setter
function setFilter(f) {
  filter = f;
  render();
}

// Render (only works on tasks.html)
function render() {
  const list = document.getElementById("taskList");
  if (!list) return;

  let filtered = tasks;

  if (filter === "active") {
    filtered = tasks.filter(t => !t.completed);
  } else if (filter === "completed") {
    filtered = tasks.filter(t => t.completed);
  }

  list.innerHTML = "";

  filtered.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span style="text-decoration:${task.completed ? "line-through" : "none"}">
        ${task.text}
      </span>
      <div>
        <button onclick="toggle(${task.id})">✔</button>
        <button onclick="removeTask(${task.id})">🗑</button>
      </div>
    `;

    list.appendChild(li);
  });

  const counter = document.getElementById("counter");
  if (counter) {
    counter.innerText = `${tasks.filter(t => !t.completed).length} tasks left`;
  }
}

// auto render
render();