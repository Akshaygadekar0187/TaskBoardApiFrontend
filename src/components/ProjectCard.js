import React from 'react';
import { Link } from 'react-router-dom';

export default function ProjectCard({ project }) {
  const counts = project.statusCounts || {};
  const summary = `
${counts.Todo || 0} Todo · ${counts.InProgress || 0} In Progress · ${counts.Review || 0} Review · ${counts.Done || 0} Done`;

  return (
    <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: 16, padding: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#111827' }}>{project.name}</div>
          {project.description ? <div style={{ color: '#6b7280', marginTop: 4 }}>{project.description}</div> : null}
          <div style={{ color: '#374151', marginTop: 8, fontWeight: 600, fontSize: 13 }}>{summary}</div>
        </div>
        <div>
          <Link to={`/projects/${project.id}`} style={{ textDecoration: 'none', fontWeight: 800 }}>Open →</Link>
        </div>
      </div>
    </div>
  );
}
