import { useRef, useState } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { api } from '../common/api';
import { db } from '../common/firebase';
import firebase from 'firebase/compat/app';

export default function TaskForm() {
  const validator = useRef(new SimpleReactValidator());
  const [, force] = useState(0);
  const [form, setForm] = useState({ name: '', dueDate: '' });
  const [saving, setSaving] = useState(false);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();

    const valid =
      validator.current.check('required', form.name) &&
      validator.current.check('required', form.dueDate);

    if (!valid) {
      validator.current.showMessages();
      return force(x => x + 1);
    }

    setSaving(true);

    const res = await api.get('/todos/1');
    const prioritySuggested = res.data?.completed ? 'Alta' : 'Media';
    const due = new Date(form.dueDate);

    await db.collection('tasks').add({
      name: form.name,
      dueDate: firebase.firestore.Timestamp.fromDate(due),
      prioritySuggested,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    });

    setForm({ name: '', dueDate: '' });
    setSaving(false);
  };

  return (
    <form onSubmit={submit} style={{ marginTop: 12 }}>
      <div>
        <label>Nombre de la tarea</label>
        <input name="name" value={form.name} onChange={onChange} />
        <small style={{ color: 'crimson' }}>
          {validator.current.message('nombre', form.name, 'required')}
        </small>
      </div>

      <div>
        <label>Fecha límite</label>
        <input type="date" name="dueDate" value={form.dueDate} onChange={onChange} />
        <small style={{ color: 'crimson' }}>
          {validator.current.message('fecha límite', form.dueDate, 'required')}
        </small>
      </div>

      <button disabled={saving} type="submit">
        {saving ? 'Guardando…' : 'Guardar tarea'}
      </button>
    </form>
  );
}
