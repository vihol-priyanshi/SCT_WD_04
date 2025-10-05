// Select elements
const taskInput = document.getElementById("taskInput");
const taskDateTime = document.getElementById("taskDateTime");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add new task
function addTask() {
  const taskText = taskInput.value.trim();
  const taskDate = taskDateTime.value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");

  // Task text
  const taskSpan = document.createElement("span");
  taskSpan.textContent = taskText;

  // Add date/time if any
  if (taskDate) {
    const small = document.createElement("small");
    small.textContent = new Date(taskDate).toLocaleString();
    li.appendChild(small);
  }

  // Buttons
  const btnDiv = document.createElement("div");
  btnDiv.className = "task-buttons";

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✅";
  completeBtn.onclick = () => li.classList.toggle("completed");

  const editBtn = document.createElement("button");
  editBtn.textContent = "✏️";
  editBtn.onclick = () => editTask(taskSpan);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";
  deleteBtn.onclick = () => li.remove();

  btnDiv.append(completeBtn, editBtn, deleteBtn);

  li.prepend(taskSpan);
  li.appendChild(btnDiv);

  taskList.appendChild(li);

  taskInput.value = "";
  taskDateTime.value = "";
}

// Edit task
function editTask(taskSpan) {
  const newText = prompt("Edit your task:", taskSpan.textContent);
  if (newText !== null && newText.trim() !== "") {
    taskSpan.textContent = newText.trim();
  }
}

// Button click
addBtn.addEventListener("click", addTask);

// Enter key adds task
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

