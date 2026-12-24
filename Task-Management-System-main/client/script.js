const API_URL = "http://localhost:5000/api/tasks";

async function loadTasks() {
    const taskList = document.getElementById("taskList");

    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        taskList.innerHTML = "";

        (data.tasks || []).forEach(task => {
            const li = document.createElement("li");

            const title = document.createElement("span");
            title.textContent = task.title;

            const status = document.createElement("select");

            ["Pending", "In Progress", "Completed"].forEach(value => {
                const option = document.createElement("option");
                option.value = value;
                option.textContent = value;
                status.appendChild(option);
            });

            status.value = task.status || "Pending";

            status.addEventListener("change", () => {
                updateStatus(task._id, status.value);
            });

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.onclick = () => editTask(task._id, task.title);

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.onclick = () => deleteTask(task._id);

            li.append(title, status, editButton, deleteButton);
            taskList.appendChild(li);
        });

    } catch (error) {
        console.log("Error loading tasks:", error);
    }
}

async function addTask() {
    const input = document.getElementById("taskInput");
    const title = input.value.trim();

    if (!title) {
        alert("Please enter a task");
        return;
    }

    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
    });

    if (response.ok) {
        input.value = "";
        loadTasks();
    } else {
        alert("Task could not be added");
    }
}

async function editTask(id, oldTitle) {
    const newTitle = prompt("Enter new task name:", oldTitle);

    if (!newTitle || !newTitle.trim()) return;

    const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle.trim() })
    });

    if (response.ok) {
        loadTasks();
    } else {
        alert("Edit failed");
    }
}

async function updateStatus(id, status) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
    });

    if (response.ok) {
        loadTasks();
    } else {
        alert("Status update failed");
    }
}

async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) return;

    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {
        loadTasks();
    } else {
        alert("Delete failed");
    }
}

loadTasks();