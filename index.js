let input = document.getElementById("todo-input");
let button = document.getElementById("add-btn");
let list = document.getElementById("todo-list");
let messageBox = document.getElementById("message");
let welcomeText = document.getElementById("welcome");
let searchInput = document.getElementById("search");
let counter = document.getElementById("counter");

let todos = [];
let currentFilter = "all";

/* USER */
let username = localStorage.getItem("username");
if (!username) {
  username = prompt("Enter your name:");
  localStorage.setItem("username", username);
}
welcomeText.innerText = "Welcome, " + username;

/* LOAD */
let saved = localStorage.getItem("todos");
if (saved) {
  todos = JSON.parse(saved);
}
renderTodos();

/* ADD */
button.onclick = () => {
  let value = input.value.trim();
  if (!value) return alert("Empty task!");

  todos.push({
    text: value,
    completed: false,
    deleted: false
  });

  save();
  renderTodos();
  input.value = "";
};

/* ENTER */
input.addEventListener("keypress", e => {
  if (e.key === "Enter") button.click();
});

/* FILTER BUTTONS */
document.getElementById("all").onclick = () => {
  currentFilter = "all";
  renderTodos();
};

document.getElementById("completed").onclick = () => {
  currentFilter = "completed";
  renderTodos();
};

document.getElementById("pending").onclick = () => {
  currentFilter = "pending";
  renderTodos();
};

/* SEARCH */
searchInput.addEventListener("input", renderTodos);

/* RENDER */
function renderTodos() {
  list.innerHTML = "";

  let search = searchInput.value.toLowerCase();

  for (let i = 0; i < todos.length; i++) {

    if (todos[i].deleted) continue;

    if (currentFilter === "completed" && !todos[i].completed) continue;
    if (currentFilter === "pending" && todos[i].completed) continue;

    if (!todos[i].text.toLowerCase().includes(search)) continue;

    let li = document.createElement("li");

    let textSpan = document.createElement("span");
    textSpan.innerText = todos[i].text;

    if (todos[i].completed) {
      textSpan.classList.add("completed");
    }

    /* ✔ DONE */
  let done = document.createElement("button");

// 👇 text changes based on state
if (todos[i].completed) {
  done.innerText = "✔";
  done.classList.add("done-btn");
  done.disabled = true;
} else {
  done.innerText = "Complete";
  done.classList.add("complete-btn");
}

done.onclick = (e) => {
  e.stopPropagation();

  todos[i].completed = true;

  messageBox.innerText = `🎉 Congrats ${username}!`;

  save();
  renderTodos();
};

    /* EDIT */
    let edit = document.createElement("button");
    edit.innerText = "Edit";
    edit.classList.add("edit-btn");

    edit.onclick = (e) => {
      e.stopPropagation();
      let t = prompt("Edit:", todos[i].text);
      if (t && t.trim() !== "") {
        todos[i].text = t;
        save();
        renderTodos();
      }
    };

    /* DELETE */
    let del = document.createElement("button");
    del.innerText = "Delete";
    del.classList.add("delete-btn");

    del.onclick = (e) => {
      e.stopPropagation();
      todos[i].deleted = true;
      save();
      renderTodos();
    };

    /* BUTTON GROUP */
    let btnGroup = document.createElement("div");
    btnGroup.classList.add("btn-group");

    btnGroup.append(done, edit, del);

    li.append(textSpan, btnGroup);

    // ✅ IMPORTANT FIX
    list.appendChild(li);
  }

  updateCounter();
}

/* COUNTER */
function updateCounter() {
  let total = todos.filter(t => !t.deleted).length;
  let completed = todos.filter(t => t.completed && !t.deleted).length;

  counter.innerText = `Total: ${total} | Completed: ${completed}`;
}

/* SAVE */
function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

/* DARK MODE */
document.getElementById("toggle-mode").onclick = () => {
  document.body.classList.toggle("dark");
};

/* CLEAR */
document.getElementById("clear-all").onclick = () => {
  if (confirm("Clear all?")) {
    todos = [];
    save();
    renderTodos();
  }
};