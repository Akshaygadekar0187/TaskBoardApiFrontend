import React from 'react';

export default function FormErrors({ errors }) {
  if (!errors) return null;
  return (
    <div style={{ marginTop: 10, padding: 10, borderRadius: 12, background: '#fff7ed', border: '1px solid #fed7aa', color: '#9a3412' }}>
      <div style={{ fontWeight: 800, marginBottom: 6 }}>Please fix the following:</div>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        {Object.keys(errors).map((k) => (
          <li key={k}><strong>{k}:</strong> {(errors[k] || []).join(', ')}</li>
        ))}
      </ul>
    </div>
  );
}
