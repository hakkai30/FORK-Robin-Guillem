// Seleccionamos elementos
const formulario = document.getElementById('formulario-tareas');
const listaTareas = document.getElementById('lista-tareas');

// Función para añadir botón eliminar a un li
function agregarBotonEliminar(li) {
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.addEventListener('click', () => {
        listaTareas.removeChild(li);
    });
    li.appendChild(btnEliminar);
}

// Añadir botones a las tareas ya existentes
const tareasExistentes = listaTareas.querySelectorAll('li');
tareasExistentes.forEach(li => agregarBotonEliminar(li));

// Evento submit del formulario
formulario.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que se recargue la página

    const input = formulario.querySelector('input');
    const tareaTexto = input.value.trim();
    if(tareaTexto === '') return;

    const li = document.createElement('li');
    li.textContent = tareaTexto;

    agregarBotonEliminar(li);
    listaTareas.appendChild(li);

    input.value = '';
});
