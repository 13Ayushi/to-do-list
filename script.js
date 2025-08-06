 const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;
  addTask(taskText);
  taskInput.value = "";
});

function addTask(text, isCompleted = false) {
  const li = document.createElement("li");
  li.className = "task-item";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = isCompleted;

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = text;

  if (isCompleted) span.classList.add("completed");

  checkbox.addEventListener("change", () => {
    span.classList.toggle("completed");
  });

  const taskLeft = document.createElement("div");
  taskLeft.className = "task-left";
  taskLeft.appendChild(checkbox);
  taskLeft.appendChild(span);

  const taskActions = document.createElement("div");
  taskActions.className = "task-actions";

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete";

  editBtn.addEventListener("click", () => {
    if (editBtn.textContent === "Edit") {
      const input = document.createElement("input");
      input.type = "text";
      input.value = span.textContent;
      input.className = "edit-input";

      taskLeft.replaceChild(input, span);
      editBtn.textContent = "Save";
    } else {
      const newText = taskLeft.querySelector("input").value.trim();
      if (newText !== "") {
        span.textContent = newText;
        taskLeft.replaceChild(span, taskLeft.querySelector("input"));
        editBtn.textContent = "Edit";
      }
    }
  });

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  taskActions.appendChild(editBtn);
  taskActions.appendChild(deleteBtn);

  li.appendChild(taskLeft);
  li.appendChild(taskActions);
  taskList.appendChild(li);
}
