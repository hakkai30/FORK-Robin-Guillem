// Seleccionamos elementos
const formulario = document.getElementById('formulario-tareas');
const listaTareas = document.getElementById('lista-tareas');

// Evento submit del formulario
formulario.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que se recargue la página

    // Tomamos el valor del input
    const input = formulario.querySelector('input');
    const tareaTexto = input.value.trim();

    if(tareaTexto === '') return;

    // Creamos elemento li
    const li = document.createElement('li');
    li.textContent = tareaTexto;

    // Botón eliminar
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.addEventListener('click', () => {
        listaTareas.removeChild(li);
    });

    li.appendChild(btnEliminar);
    listaTareas.appendChild(li);

    // Limpiar input
    input.value = '';
});
