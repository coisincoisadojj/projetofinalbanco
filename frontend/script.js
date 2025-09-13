const API_URL = "http://localhost:3000/tasks";

const taskForm = document.getElementById("task-form");
const taskTitle = document.getElementById("task-title");
const taskList = document.getElementById("task-list");

// Função para listar tarefas
async function fetchTasks() {
    const res = await fetch(API_URL);
    const tasks = await res.json();

    taskList.innerHTML = "";
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";
        li.innerHTML = `
            <span>${task.title}</span>
            <div class="actions">
                <button class="complete-btn">${task.completed ? "Desmarcar" : "Concluir"}</button>
                <button class="delete-btn">Excluir</button>
            </div>
        `;

        // Marcar como concluída
        li.querySelector(".complete-btn").addEventListener("click", () => toggleComplete(task));

        // Deletar tarefa
        li.querySelector(".delete-btn").addEventListener("click", () => deleteTask(task.id));

        taskList.appendChild(li);
    });
}

// Criar tarefa
taskForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = taskTitle.value.trim();
    if (!title) return;

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
    });

    taskTitle.value = "";
    fetchTasks();
});

// Toggle concluída
async function toggleComplete(task) {
    await fetch(`${API_URL}/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: task.title, completed: task.completed ? 0 : 1 })
    });
    fetchTasks();
}

// Deletar tarefa
async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchTasks();
}

// Carregar tarefas ao abrir a página
fetchTasks();
