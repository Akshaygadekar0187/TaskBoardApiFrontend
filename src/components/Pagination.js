import React from 'react';

export default function Pagination({ page, totalPages, onChange }) {
  if (!totalPages || totalPages <= 1) return null;
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 14 }}>
      <button onClick={() => onChange(Math.max(1, page - 1))} disabled={page <= 1}>Prev</button>
      <div style={{ color: '#374151' }}>Page {page} / {totalPages}</div>
      <button onClick={() => onChange(Math.min(totalPages, page + 1))} disabled={page >= totalPages}>Next</button>
    </div>
  );
}
