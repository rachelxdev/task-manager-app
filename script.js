const api = "http://localhost:5000/tasks";

function login() {

  const username = document.getElementById("username").value;

  const password = document.getElementById("password").value;

  if (username === "admin" && password === "1234") {

    document.getElementById("loginPage").style.display = "none";

    document.getElementById("taskPage").style.display = "block";

    fetchTasks();

  } else {

    document.getElementById("error").innerText = "Invalid username or password";

  }
}

async function fetchTasks() {

  const res = await fetch(api);

  const tasks = await res.json();

  const taskList = document.getElementById("taskList");

  taskList.innerHTML = "";

  tasks.forEach(task => {

    const div = document.createElement("div");

    div.className = "task";

    div.innerHTML = `
      <span style="text-decoration:${task.completed ? 'line-through' : 'none'}">
        ${task.text}
      </span>

      <div>
        <button onclick="toggleTask(${task.id})">Complete</button>

        <button onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

    taskList.appendChild(div);
  });
}

async function addTask() {

  const input = document.getElementById("taskInput");

  await fetch(api, {
    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      text: input.value
    })
  });

  input.value = "";

  fetchTasks();
}

async function toggleTask(id) {

  await fetch(`${api}/${id}`, {
    method: "PUT"
  });

  fetchTasks();
}

async function deleteTask(id) {

  await fetch(`${api}/${id}`, {
    method: "DELETE"
  });

  fetchTasks();
}