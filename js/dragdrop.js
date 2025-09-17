// dragdrop.js - handles drag and drop logic
import { saveTasks, loadTasks } from "./storage.js";
import { renderTasks } from "./dom.js";

export function enableDragAndDrop() {
  const columns = document.querySelectorAll(".task-list");
  let draggedId = null;

  document.addEventListener("dragstart", e => {
    if (e.target.classList.contains("task")) {
      draggedId = e.target.dataset.id;
      e.target.classList.add("dragging");
    }
  });

  document.addEventListener("dragend", e => {
    if (e.target.classList.contains("task")) {
      e.target.classList.remove("dragging");
    }
  });

  columns.forEach(col => {
    col.addEventListener("dragover", e => {
      e.preventDefault();
      col.parentElement.classList.add("drag-over");
    });

    col.addEventListener("dragleave", () => {
      col.parentElement.classList.remove("drag-over");
    });

    col.addEventListener("drop", () => {
      col.parentElement.classList.remove("drag-over");
      const tasks = loadTasks();
      const task = tasks.find(t => t.id == draggedId);
      task.status = col.id; // update status
      saveTasks(tasks);
      renderTasks(tasks);
    });
  });
}
