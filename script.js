document.addEventListener("DOMContentLoaded", function () {
  const addButton = document.getElementById("add-task-btn");
  const taskInput = document.getElementById("task-input");
  const taskList = document.getElementById("task-list");

  // Initialize tasks array
  let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

  // Function to add a task
  function addTask(taskText = null, save = true) {
    // If taskText not provided, get it from input field
    if (taskText === null) {
      taskText = taskInput.value.trim();
      if (taskText === "") {
        alert("Please enter a task");
        return;
      }
    }

    // Create <li> element
    const li = document.createElement("li");
    li.textContent = taskText;

    // Create remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove-btn");

    // Remove task from DOM and Local Storage
    removeBtn.onclick = function () {
      taskList.removeChild(li);

      // Update tasks array and Local Storage
      tasks = tasks.filter(t => t !== taskText);
      localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    // Append button and li
    li.appendChild(removeBtn);
    taskList.appendChild(li);

    // Clear input field if added via input
    if (taskText === taskInput.value.trim()) taskInput.value = "";

    // Save to Local Storage if needed
    if (save) {
      tasks.push(taskText);
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }

  // Load tasks from Local Storage on page load
  function loadTasks() {
    tasks.forEach(taskText => addTask(taskText, false));
  }

  // Event listeners
  addButton.addEventListener("click", () => addTask());
  taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      addTask();
    }
  });

  // Load tasks initially
  loadTasks();
});
