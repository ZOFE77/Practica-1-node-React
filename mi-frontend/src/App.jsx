import { useEffect, useState } from 'react'; // Importa los hooks de React

function App() {
  // Estado para guardar la lista de tareas
  const [tareas, setTareas] = useState([]);
  // Estado para guardar el texto de la nueva tarea
  const [texto, setTexto] = useState('');

  // useEffect se ejecuta una vez al montar el componente
  useEffect(() => {
    // Hace una petición GET a la API para obtener las tareas
    fetch('http://localhost:3000/tareas')
      .then(res => res.json()) // Convierte la respuesta a JSON
      .then(setTareas);        // Actualiza el estado con las tareas recibidas
  }, []); // El array vacío significa que solo se ejecuta una vez

  // Función para agregar una tarea nueva
  const agregarTarea = async (e) => {
    e.preventDefault(); // Evita que el formulario recargue la página
    // Hace una petición POST a la API para agregar la tarea
    const res = await fetch('http://localhost:3000/tareas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }, // Indica que se envía JSON
      body: JSON.stringify({ texto }) // Envía el texto de la nueva tarea
    });
    const nueva = await res.json(); // Recibe la tarea creada desde la API
    setTareas([...tareas, nueva]);  // Agrega la nueva tarea al estado
    setTexto('');                   // Limpia el input
  };

  // Función para eliminar una tarea por su id
  const eliminarTarea = async (id) => {
    // Hace una petición DELETE a la API para eliminar la tarea
    await fetch(`http://localhost:3000/tareas/${id}`, { method: 'DELETE' });
    // Actualiza el estado quitando la tarea eliminada
    setTareas(tareas.filter(t => t.id !== id));
  };

  // Renderiza el componente
  return (
    <div style={{ padding: 20 }}>
      <h1>Mis tareas</h1>
      {/* Formulario para agregar una nueva tarea */}
      <form onSubmit={agregarTarea}>
        <input
          value={texto} // El valor del input es el estado 'texto'
          onChange={e => setTexto(e.target.value)} // Actualiza el estado al escribir
          placeholder="Nueva tarea"
          required // Hace que el input sea obligatorio
        />
        <button type="submit">Agregar</button>
      </form>
      {/* Lista de tareas */}
      <ul>
        {tareas.map(t => (
          <li key={t.id}>
            {t.texto}
            {/* Botón para eliminar la tarea */}
            <button onClick={() => eliminarTarea(t.id)} style={{ marginLeft: 10 }}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
