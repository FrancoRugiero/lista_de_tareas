// Obtiene referencias a los elementos del DOM por su ID
const taskInput = document.getElementById('taskInput'); // Campo de texto
const addBtn = document.getElementById('addBtn'); // Botón Agregar
const taskList = document.getElementById('taskList'); // Lista UL donde van las tareas

// Carga las tareas desde localStorage o arranca con un array vacío
let tasks = JSON.parse(localStorage.getItem('tasks') || '[]'); // Convierte el string a array

// Función para guardar el estado actual en localStorage
function save() { // Declara función save
  localStorage.setItem('tasks', JSON.stringify(tasks)); // Guarda el array como string
}

// Renderiza todas las tareas en la lista
function render() { // Declara función render
  taskList.innerHTML = ''; // Limpia la lista
  tasks.forEach((t, index) => { // Recorre cada tarea con su índice
    const li = document.createElement('li'); // Crea un elemento <li>
    li.className = 'task' + (t.done ? ' done' : ''); // Agrega clase según si está hecha
    const title = document.createElement('span'); // Crea un <span> para el título
    title.className = 'title'; // Clase para estilos
    title.textContent = t.text; // Texto de la tarea
    const actions = document.createElement('div'); // Contenedor de botones
    actions.className = 'actions'; // Clase para estilos

    const completeBtn = document.createElement('button'); // Botón completar
    completeBtn.className = 'small complete'; // Clases
    completeBtn.textContent = t.done ? 'Deshacer' : 'Hecha'; // Texto dinámico
    completeBtn.onclick = () => { // Evento click
      tasks[index].done = !tasks[index].done; // Alterna estado
      save(); // Guarda cambios
      render(); // Vuelve a pintar
    };

    const deleteBtn = document.createElement('button'); // Botón eliminar
    deleteBtn.className = 'small delete'; // Clases
    deleteBtn.textContent = 'Eliminar'; // Texto
    deleteBtn.onclick = () => { // Evento click
      tasks.splice(index, 1); // Quita la tarea del array
      save(); // Guarda
      render(); // Re-renderiza
    };

    actions.appendChild(completeBtn); // Agrega botón completar
    actions.appendChild(deleteBtn); // Agrega botón eliminar

    li.appendChild(title); // Inserta el título en la li
    li.appendChild(actions); // Inserta los botones en la li
    taskList.appendChild(li); // Inserta la li en la lista
  });
}

// Agrega una nueva tarea a partir del input
function addTask() { // Declara función addTask
  const text = taskInput.value.trim(); // Obtiene texto y remueve espacios
  if (!text) return; // Si está vacío, no hace nada
  tasks.push({ text, done: false }); // Agrega al array
  taskInput.value = ''; // Limpia input
  save(); // Guarda
  render(); // Vuelve a pintar
}

// Conecta el botón a la función para agregar
addBtn.addEventListener('click', addTask); // Click en botón
// Permite agregar con Enter dentro del input
taskInput.addEventListener('keydown', (e) => { // Escucha teclas
  if (e.key === 'Enter') addTask(); // Si es Enter, agrega
});

// Primera renderización al cargar la página
render(); // Dibuja la lista inicial
