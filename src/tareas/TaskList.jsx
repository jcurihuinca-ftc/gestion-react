import React from 'react';

export default function TaskList({ items, onDelete }) {
  return (
    <ul>
      {items.map(t => (
        <React.Fragment key={t.id}>
          <li>
            <strong>{t.name}</strong>
            {' - vence: '}
            {t.dueDate?.toDate?.().toLocaleDateString?.() || '-'}
            {t.prioritySuggested && <em> · Prioridad: {t.prioritySuggested}</em>}
            <div>
              <button onClick={() => onDelete(t.id)}>Eliminar</button>
            </div>
          </li>
        </React.Fragment>
      ))}
    </ul>
  );
}
