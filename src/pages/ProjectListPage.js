import React, { useEffect, useState } from 'react';
import useApi from '../hooks/useApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';
import ProjectCard from '../components/ProjectCard';
import FormErrors from '../components/FormErrors';
import { useNotification } from '../context/NotificationContext';

export default function ProjectListPage() {
  const api = useApi();
  const { notify } = useNotification();
  const [projects, setProjects] = useState([]);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ name: '', description: '' });
  const [formErrors, setFormErrors] = useState(null);

  const load = () => api.get('/api/projects').then(setProjects).catch(() => {});

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setFormErrors(null);
    try {
      await api.post('/api/projects', { name: form.name, description: form.description || null });
      notify('success', 'Project created');
      setCreating(false);
      setForm({ name: '', description: '' });
      load();
    } catch (err) {
     if (err.response?.data?.errors) {
  setFormErrors(err.response.data.errors);
} else {
  notify('error', err.response?.data?.message || err.message || 'Failed to create project');
}
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 900, color: '#111827' }}>Projects</h1>
          <p style={{ color: '#6b7280', marginTop: 6 }}>Create and manage projects. Click a project to open its task board.</p>
        </div>
        <button onClick={() => setCreating((v) => !v)} style={{ padding: '10px 12px', borderRadius: 12, border: '1px solid #e5e7eb', background: 'white', fontWeight: 800 }}>
          {creating ? 'Close' : 'Add Project'}
        </button>
      </div>

      <ErrorBanner error={api.error} />

      {creating ? (
        <form onSubmit={submit} style={{ marginTop: 14, background: 'white', border: '1px solid #e5e7eb', borderRadius: 16, padding: 14, display: 'grid', gap: 10 }}>
          <div style={{ fontWeight: 900 }}>New Project</div>
          <div style={{ display: 'grid', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 800 }}>Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Project name" />
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 800 }}>Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Optional description" rows={3} />
          </div>
          <button type="submit" disabled={api.loading} style={{ padding: '10px 12px', borderRadius: 12, border: '1px solid #111827', background: '#111827', color: 'white', fontWeight: 900 }}>
            {api.loading ? 'Creating...' : 'Create'}
          </button>
          <FormErrors errors={formErrors} />
        </form>
      ) : null}

      {api.loading && projects.length === 0 ? <LoadingSpinner label="Loading projects" /> : null}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12, marginTop: 14 }}>
        {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
      </div>
    </div>
  );
}
