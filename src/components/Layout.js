import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Layout({ children }) {
  return (
    <div style={{ minHeight: '100vh', background: '#f3f4f6' }}>
      <header style={{ background: 'white', borderBottom: '1px solid #e5e7eb' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/" style={{ fontWeight: 800, textDecoration: 'none', color: '#111827' }}>Task Board</Link>
          <nav style={{ display: 'flex', gap: 12 }}>
            <NavLink to="/" end style={({ isActive }) => ({ textDecoration: 'none', color: isActive ? '#111827' : '#6b7280', fontWeight: 600 })}>Dashboard</NavLink>
            <NavLink to="/projects" style={({ isActive }) => ({ textDecoration: 'none', color: isActive ? '#111827' : '#6b7280', fontWeight: 600 })}>Projects</NavLink>
          </nav>
        </div>
      </header>
      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '18px 16px' }}>
        {children}
      </main>
    </div>
  );
}
