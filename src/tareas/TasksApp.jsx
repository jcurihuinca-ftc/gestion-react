import { useEffect, useState } from 'react';
import { db, fns } from '../common/firebase';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

export default function TasksApp() {
  const [showForm, setShowForm] = useState(false);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const unsub = db.collection('tasks')
      .orderBy('dueDate', 'asc')
      .onSnapshot(snap => setTasks(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
    return () => unsub();
  }, []);

  const handleDelete = async (id) => {
    const callable = fns.httpsCallable('deleteTask');
    await callable({ id });
  };

  return (
    <div>
      <h2>Gestión de Tareas</h2>

      <button onClick={() => setShowForm(v => !v)}>
        {showForm ? 'Cerrar formulario' : 'Agregar Tarea'}
      </button>

      {showForm && <TaskForm />}

      {tasks.length === 0
        ? <p>No hay tareas pendientes</p>
        : <TaskList items={tasks} onDelete={handleDelete} />}
    </div>
  );
}
