// app.js - main entry point
import { loadTasks } from "./storage.js";
import { renderTasks } from "./dom.js";
import { enableDragAndDrop } from "./dragdrop.js";
import { handleForm } from "./events.js";

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  const tasks = loadTasks();
  renderTasks(tasks);
  handleForm();
  enableDragAndDrop();
});
