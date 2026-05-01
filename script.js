var taskInput = document.getElementById("taskInput");
var taskList = document.getElementById("taskList");

var tasks = JSON.parse(localStorage.getItem("tasks")) || [];

showTasks();

taskInput.addEventListener("keydown", function(event) {
  if (event.key == "Enter") {
    event.preventDefault();

    var taskName = taskInput.value.trim();

    if (taskName == "") {
      alert("Please enter a task");
      return;
    }

    var task = {
      name: taskName,
      completed: false
    };

    tasks.push(task);
    saveTasks();
    showTasks();

    taskInput.value = "";
  }
});

function showTasks() {
  taskList.innerHTML = "";

  for (var i = 0; i < tasks.length; i++) {
    var li = document.createElement("li");

    var span = document.createElement("span");
    span.innerText = tasks[i].name;

    if (tasks[i].completed == true) {
      span.className = "completed";
    }

    var icons = document.createElement("div");
    icons.className = "icons";

    var checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tasks[i].completed;
    checkbox.setAttribute("onclick", "completeTask(" + i + ")");

    var editBtn = document.createElement("button");
    editBtn.innerText = "✎";
    editBtn.setAttribute("onclick", "editTask(" + i + ")");

    var deleteBtn = document.createElement("button");
    deleteBtn.innerText = "x";
    deleteBtn.setAttribute("onclick", "deleteTask(" + i + ")");

    icons.appendChild(checkbox);
    icons.appendChild(editBtn);
    icons.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(icons);

    taskList.appendChild(li);
  }
}

function completeTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  showTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  showTasks();
}

function editTask(index) {
  var newName = prompt("Enter new task name", tasks[index].name);

  if (newName != null && newName.trim() != "") {
    tasks[index].name = newName.trim();
    saveTasks();
    showTasks();
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}