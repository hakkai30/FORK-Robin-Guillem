const form = document.getElementById('todo-form');
const input = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const clearAllBtn = document.getElementById('clear-all');

let tasks = [];

form.addEventListener('submit', afegirTasca);

function afegirTasca(e) {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(task);
    renderTasks();
    input.value = '';
}

function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.dataset.id = task.id;

        if (task.completed) li.classList.add('completed');

        const spanText = document.createElement('span');
        spanText.textContent = task.text;

        const btnComplete = document.createElement('button');
        btnComplete.textContent = task.completed ? 'Desmarcar' : 'Completar';
        btnComplete.classList.add('btn-complete');

        const btnDelete = document.createElement('button');
        btnDelete.textContent = 'Eliminar';
        btnDelete.classList.add('btn-delete');

        li.append(spanText, btnComplete, btnDelete);
        taskList.appendChild(li);
    });
}

taskList.addEventListener('click', e => {
    const li = e.target.closest('li');
    if (!li) return;

    const id = Number(li.dataset.id);

    if (e.target.classList.contains('btn-complete')) {
        tasks = tasks.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );
    }

    if (e.target.classList.contains('btn-delete')) {
        tasks = tasks.filter(t => t.id !== id);
    }

    renderTasks();
});

clearAllBtn.addEventListener('click', () => {
    tasks = [];
    renderTasks();
});
