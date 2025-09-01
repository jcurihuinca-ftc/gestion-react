import { useEffect, useState } from 'react';
import { db, fns } from '../common/firebase';
import ProjectForm from './ProjectForm';
import ProjectList from './ProjectList';

export default function ProjectsApp() {
  const [showForm, setShowForm] = useState(false);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const unsub = db.collection('projects')
      .orderBy('createdAt', 'desc')
      .onSnapshot(snap => setProjects(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
    return () => unsub();
  }, []);

  const handleDelete = async (id) => {
    const callable = fns.httpsCallable('deleteProject');
    await callable({ id });
  };

  return (
    <div>
      <h2>Gestión de Proyectos</h2>

      <button onClick={() => setShowForm(v => !v)}>
        {showForm ? 'Cerrar formulario' : 'Agregar Proyecto'}
      </button>

      {showForm && <ProjectForm />}{/* condicional */}

      {projects.length === 0
        ? <p>No hay proyectos</p>
        : <ProjectList items={projects} onDelete={handleDelete} />}
    </div>
  );
}
