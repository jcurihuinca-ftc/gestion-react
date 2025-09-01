import { useState } from 'react';
import ProjectsApp from './proyectos/ProjectsApp';
import TasksApp from './tareas/TasksApp';

export default function App() {
  const [tab, setTab] = useState('proyectos');

  return (
    <div style={{ padding: 16 }}>
      <h1>Unidad II - Evaluación 2</h1>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button onClick={() => setTab('proyectos')}>Proyectos</button>
        <button onClick={() => setTab('tareas')}>Tareas</button>
      </div>

      {tab === 'proyectos' ? <ProjectsApp /> : <TasksApp />}
    </div>
  );
}
