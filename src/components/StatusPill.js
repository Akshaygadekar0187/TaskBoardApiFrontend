import React from 'react';

const bg = {
  Todo: '#e5e7eb',
  InProgress: '#dbeafe',
  Review: '#fef3c7',
  Done: '#dcfce7'
};
const fg = {
  Todo: '#374151',
  InProgress: '#1d4ed8',
  Review: '#92400e',
  Done: '#166534'
};

export default function StatusPill({ value }) {
  return (
    <span style={{ padding: '2px 8px', borderRadius: 999, background: bg[value] || '#e5e7eb', color: fg[value] || '#374151', fontSize: 12, fontWeight: 700 }}>
      {value}
    </span>
  );
}
