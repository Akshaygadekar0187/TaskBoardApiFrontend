import React from 'react';

export default function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 18, height: 18, border: '3px solid #d1d5db', borderTopColor: '#111827', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      <div style={{ color: '#374151' }}>{label}</div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
