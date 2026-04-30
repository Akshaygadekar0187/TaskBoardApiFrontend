import React from 'react';

const colors = {
  Low: '#6b7280',
  Medium: '#2563eb',
  High: '#f59e0b',
  Critical: '#dc2626'
};

export default function PriorityBadge({ value }) {
  const color = colors[value] || '#6b7280';
  return (
    <span style={{ padding: '2px 8px', borderRadius: 999, background: '#fff', border: `1px solid ${color}`, color, fontSize: 12, fontWeight: 700 }}>
      {value}
    </span>
  );
}
