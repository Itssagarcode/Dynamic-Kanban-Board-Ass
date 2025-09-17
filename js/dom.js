// dom.js - rendering and DOM utilities

export function createTaskElement(task) {
  const div = document.createElement("div");
  div.classList.add("task");
  div.draggable = true;
  div.dataset.id = task.id;
  div.innerHTML = `
    <strong>${task.title}</strong>
    <p>${task.description}</p>
  `;
  return div;
}

export function renderTasks(tasks) {
  // Clear all lists
  ["todo", "in-progress", "done"].forEach(col => {
    document.getElementById(col).innerHTML = "";
  });

  // Render tasks into correct columns
  tasks.forEach(task => {
    const col = document.getElementById(task.status);
    col.appendChild(createTaskElement(task));
  });
}
