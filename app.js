const form = document.getElementById('formulario-tareas');
const input = document.querySelector('#formulario-tareas input[type="text"]');
const taskList = document.getElementById('lista-tareas');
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
    input.focus();
}

function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.dataset.id = task.id;

        const spanText = document.createElement('span');
        spanText.textContent = task.text;

        if (task.completed) {
            li.classList.add('completed');
        }

        const btnComplete = document.createElement('button');
        btnComplete.textContent = task.completed ? 'Desmarcar' : 'Completar';
        btnComplete.classList.add('btn-complete');

        const btnDelete = document.createElement('button');
        btnDelete.textContent = 'Eliminar';
        btnDelete.classList.add('btn-delete');

        li.appendChild(spanText);
        li.appendChild(btnComplete);
        li.appendChild(btnDelete);

        taskList.appendChild(li);
    });
}

taskList.addEventListener('click', gestionarClickLista);

function gestionarClickLista(e) {
    const li = e.target.closest('li');
    if (!li) return;

    const id = Number(li.dataset.id);

    if (e.target.classList.contains('btn-complete')) {
        toggleCompleted(id);
    }

    if (e.target.classList.contains('btn-delete')) {
        eliminarTasca(id);
    }
}

function toggleCompleted(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    renderTasks();
}

function eliminarTasca(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

if (clearAllBtn) {
    clearAllBtn.addEventListener('click', () => {
        tasks = [];
        renderTasks();
    });
}
