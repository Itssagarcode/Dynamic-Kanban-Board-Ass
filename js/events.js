// events.js - handles form submission and binding
import { saveTasks, loadTasks } from "./storage.js";
import { renderTasks } from "./dom.js";

export function handleForm() {
  const form = document.getElementById("task-form");

  form.addEventListener("submit", e => {
    e.preventDefault();

    const title = document.getElementById("task-title").value.trim();
    const desc = document.getElementById("task-desc").value.trim();

    if (!title || !desc) return;

    const newTask = {
      id: Date.now(),
      title,
      description: desc,
      status: "todo"
    };

    const tasks = loadTasks();
    tasks.push(newTask);
    saveTasks(tasks);
    renderTasks(tasks);

    form.reset();
  });
}
