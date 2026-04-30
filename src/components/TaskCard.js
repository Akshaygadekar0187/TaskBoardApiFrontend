import React from 'react';
import { Link } from 'react-router-dom';
import PriorityBadge from './PriorityBadge';
import StatusPill from './StatusPill';

export default function TaskCard({ task }) {
  const overdue = task.dueDate && new Date(task.dueDate).toDateString() < new Date().toDateString() && task.status !== 'Done';
  return (
    <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: 16, padding: 14, display: 'grid', gap: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
        <div style={{ fontSize: 15, fontWeight: 800, color: '#111827' }}>{task.title}</div>
        <PriorityBadge value={task.priority} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <StatusPill value={task.status} />
        <div style={{ fontSize: 13, color: overdue ? '#dc2626' : '#374151', fontWeight: 700 }}>
          Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}
        </div>
        <Link to={`/tasks/${task.id}`} style={{ marginLeft: 'auto', fontWeight: 800, textDecoration: 'none' }}>Details →</Link>
      </div>
      {task.description ? <div style={{ color: '#6b7280', fontSize: 13 }}>{task.description}</div> : null}
    </div>
  );
}
