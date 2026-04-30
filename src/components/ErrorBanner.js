import React from 'react';

export default function ErrorBanner({ error }) {
  if (!error) return null;
  return (
    <div style={{ padding: 12, borderRadius: 12, background: '#fee2e2', border: '1px solid #fecaca', color: '#991b1b', marginBottom: 12 }}>
      <strong>Error:</strong> {error.message || 'Something went wrong'}
    </div>
  );
}
