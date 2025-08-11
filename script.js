function addTask() {
  const taskInput = document.getElementById("taskInput");
  const timeInput = document.getElementById("taskTime");
  const taskText = taskInput.value.trim();
  const taskTime = timeInput.value;

  if (taskText === "" || taskTime === "") return;

  const li = document.createElement("li");

  // Checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("task-checkbox");

  // Task + Time info
  const taskInfo = document.createElement("div");
  taskInfo.classList.add("task-info");

  const label = document.createElement("span");
  label.textContent = `${taskText} — ${formatTime(taskTime)}`;
  label.classList.add("task-text");

  taskInfo.appendChild(label);

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.onclick = () => li.remove();

  // Complete checkbox
  checkbox.onchange = () => {
    label.style.color = checkbox.checked ? "#aaa" : "#000";
  };

  li.appendChild(checkbox);
  li.appendChild(taskInfo);
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);

  taskInput.value = "";
  timeInput.value = "";
}

// Format time (24hr to 12hr with AM/PM)
function formatTime(timeStr) {
  const [hour, minute] = timeStr.split(":");
  const h = parseInt(hour);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${minute} ${period}`;
}