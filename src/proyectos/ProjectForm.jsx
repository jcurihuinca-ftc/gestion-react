import { useRef, useState } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { api } from '../common/api';
import { db } from '../common/firebase';
import firebase from 'firebase/compat/app';

export default function ProjectForm() {
  const validator = useRef(new SimpleReactValidator());
  const [, force] = useState(0);
  const [form, setForm] = useState({ name: '', description: '' });
  const [saving, setSaving] = useState(false);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!validator.current.allValid()) {
      validator.current.showMessages();
      return force(x => x + 1);
    }
    setSaving(true);

    const extra = await api.get('/users/1');
    const extraInfo = {
      ownerName: extra.data?.name,
      company: extra.data?.company?.name,
    };

    await db.collection('projects').add({
      name: form.name,
      description: form.description,
      extraInfo,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    });

    setForm({ name: '', description: '' });
    setSaving(false);
  };

  return (
    <form onSubmit={submit} style={{ marginTop: 12 }}>
      <div>
        <label>Nombre del proyecto</label>
        <input name="name" value={form.name} onChange={onChange} />
        <small style={{ color: 'crimson' }}>
          {validator.current.message('nombre', form.name, 'required')}
        </small>
      </div>

      <div>
        <label>Descripción (≥ 10)</label>
        <textarea name="description" value={form.description} onChange={onChange} />
        <small style={{ color: 'crimson' }}>
          {validator.current.message('descripción', form.description, 'required|min:10')}
        </small>
      </div>

      <button disabled={saving} type="submit">
        {saving ? 'Guardando…' : 'Guardar proyecto'}
      </button>
    </form>
  );
}
