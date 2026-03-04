// ---------- DOM refs ----------
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyMsg = document.getElementById("empty-msg");

// ---------- State ----------
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// ---------- Render ----------
function render() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    if (todo.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.classList.add("text");
    span.textContent = todo.text;
    span.addEventListener("click", () => toggleTodo(index));

    const btn = document.createElement("button");
    btn.classList.add("delete-btn");
    btn.textContent = "\u00D7"; // multiplication sign (×)
    btn.title = "Delete";
    btn.addEventListener("click", () => deleteTodo(index));

    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
  });

  emptyMsg.classList.toggle("hidden", todos.length > 0);
  save();
}

// ---------- Actions ----------
function addTodo(text) {
  todos.push({ text, completed: false });
  render();
}

function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  render();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  render();
}

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// ---------- Events ----------
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTodo(text);
  input.value = "";
  input.focus();
});

// Initial render
render();
