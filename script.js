// Función para agregar una tarea
function addTask() {
  const input = document.getElementById("taskInput"); // Captura el input
  const taskText = input.value.trim(); // Elimina espacios en blanco

  if (taskText === "") return; // Si el input está vacío, no hace nada

  const taskList = document.getElementById("taskList"); // Lista de tareas

  const li = document.createElement("li"); // Crea un nuevo <li>

  const span = document.createElement("span"); // Contenedor del texto
  span.textContent = taskText; // Asigna el texto ingresado
  li.appendChild(span); // Lo añade al <li>

  const buttons = document.createElement("div"); // Contenedor de botones
  buttons.classList.add("task-buttons"); // Le pone una clase

  // Botón Editar
  const editBtn = document.createElement("button");
  editBtn.textContent = "Editar";
  editBtn.onclick = () => {
    const newText = prompt("Edita tu tarea:", span.textContent); // Abre prompt
    if (newText !== null && newText.trim() !== "") {
      span.textContent = newText.trim(); // Actualiza el texto
    }
  };
  buttons.appendChild(editBtn); // Añade botón de editar

  // Botón Borrar
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Borrar";
  deleteBtn.classList.add("delete"); // Clase para estilo rojo
  deleteBtn.onclick = () => {
    taskList.removeChild(li); // Borra el <li> al que pertenece
  };
  buttons.appendChild(deleteBtn); // Añade botón de borrar

  li.appendChild(buttons); // Añade los botones al <li>
  taskList.appendChild(li); // Añade el <li> a la lista

  input.value = ""; // Limpia el input después de agregar
}
