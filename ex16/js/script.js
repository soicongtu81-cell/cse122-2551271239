"use strict";

const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const remainingCount = document.querySelector("#remaining-count");

let todos = [
  { id: 1, title: "Hoàn thành bài tập HTML", completed: true },
  { id: 2, title: "Ôn lại kiến thức JavaScript", completed: false },
  { id: 3, title: "Chuẩn bị bài thuyết trình", completed: false }
];

let nextId = 4;

function updateCounter() {
  const remaining = todos.filter((todo) => !todo.completed).length;
  remainingCount.textContent = String(remaining);
}

function renderTodos() {
  todoList.replaceChildren();

  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.className = "cong-viec";
    item.dataset.id = String(todo.id);

    if (todo.completed) {
      item.classList.add("done");
    }

    const checkbox = document.createElement("button");
    checkbox.type = "button";
    checkbox.className = "o-kiem";
    checkbox.dataset.action = "toggle";
    checkbox.setAttribute("aria-label", todo.completed
      ? `Đánh dấu chưa hoàn thành: ${todo.title}`
      : `Đánh dấu hoàn thành: ${todo.title}`);
    checkbox.setAttribute("aria-pressed", String(todo.completed));

    const titleButton = document.createElement("button");
    titleButton.type = "button";
    titleButton.className = "ten-viec";
    titleButton.dataset.action = "toggle";
    titleButton.textContent = todo.title;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "nut-xoa";
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "Xoá";
    deleteButton.setAttribute("aria-label", `Xoá công việc: ${todo.title}`);

    item.append(checkbox, titleButton, deleteButton);
    todoList.append(item);
  });

  updateCounter();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = todoInput.value.trim();
  if (!title) {
    todoInput.focus();
    return;
  }

  todos.push({
    id: nextId,
    title,
    completed: false
  });
  nextId += 1;
  todoInput.value = "";
  renderTodos();
  todoInput.focus();
});

todoList.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  const item = event.target.closest(".cong-viec");

  if (!actionButton || !item) {
    return;
  }

  const id = Number(item.dataset.id);

  if (actionButton.dataset.action === "delete") {
    todos = todos.filter((todo) => todo.id !== id);
  } else if (actionButton.dataset.action === "toggle") {
    todos = todos.map((todo) => (
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    ));
  }

  renderTodos();
});

renderTodos();
