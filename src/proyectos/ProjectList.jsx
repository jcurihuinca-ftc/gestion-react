import React from 'react';

export default function ProjectList({ items, onDelete }) {
  return (
    <ul>
      {items.map(p => (
        <React.Fragment key={p.id}>
          <li>
            <strong>{p.name}</strong><br/>
            {p.description}<br/>
            {p.extraInfo && (
              <em>Owner: {p.extraInfo.ownerName} · Company: {p.extraInfo.company}</em>
            )}
            <div>
              <button onClick={() => onDelete(p.id)}>Eliminar</button>
            </div>
          </li>
        </React.Fragment>
      ))}
    </ul>
  );
}
