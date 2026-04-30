import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import useApi from '../hooks/useApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';
import TaskCard from '../components/TaskCard';
import Pagination from '../components/Pagination';
import FormErrors from '../components/FormErrors';
import { useNotification } from '../context/NotificationContext';

const statuses = ['', 'Todo', 'InProgress', 'Review', 'Done'];
const priorities = ['', 'Low', 'Medium', 'High', 'Critical'];

export default function ProjectBoardPage() {
  const { projectId } = useParams();
  const api = useApi();
  const { notify } = useNotification();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1 });

  const [filters, setFilters] = useState({ status: '', priority: '', sortBy: 'createdAt', sortDir: 'desc', page: 1, pageSize: 10 });

  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', priority: 'Medium', status: 'Todo', dueDate: '' });
  const [formErrors, setFormErrors] = useState(null);

  const qs = useMemo(() => {
    const p = new URLSearchParams();
    if (filters.status) p.set('status', filters.status);
    if (filters.priority) p.set('priority', filters.priority);
    if (filters.sortBy) p.set('sortBy', filters.sortBy);
    if (filters.sortDir) p.set('sortDir', filters.sortDir);
    p.set('page', String(filters.page));
    p.set('pageSize', String(filters.pageSize));
    return p.toString();
  }, [filters]);

  const load = async () => {
    try {
      const proj = await api.get(`/api/projects/${projectId}`);
      setProject(proj);
    } catch (_) {}

    try {
      const res = await api.get(`/api/projects/${projectId}/tasks?${qs}`);
      setTasks(res.data);
      setMeta({ page: res.page, totalPages: res.totalPages, totalCount: res.totalCount, pageSize: res.pageSize });
    } catch (_) {}
  };

  useEffect(() => { load(); }, [projectId, qs]);

  const addTask = async (e) => {
    e.preventDefault();
    setFormErrors(null);
    const payload = {
      title: form.title,
      description: form.description || null,
      priority: form.priority,
      status: form.status,
      dueDate: form.dueDate || null
    };

    try {
      await api.post(`/api/projects/${projectId}/tasks`, payload);
      notify('success', 'Task created');
      setShowAdd(false);
      setForm({ title: '', description: '', priority: 'Medium', status: 'Todo', dueDate: '' });
      load();
    } catch (err) {
  if (err.response?.data?.errors) {
    setFormErrors(err.response.data.errors);
  } else {
    notify('error', err.response?.data?.message || err.message || 'Failed to create task');
  }
}
  };

  if (api.loading && !project) return <LoadingSpinner label="Loading project" />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 900, color: '#111827' }}>{project ? project.name : 'Project'}</h1>
          {project?.description ? <p style={{ color: '#6b7280', marginTop: 6 }}>{project.description}</p> : <p style={{ color: '#6b7280', marginTop: 6 }}>Task board with filters, sorting, and pagination.</p>}
        </div>
        <button onClick={() => setShowAdd((v) => !v)} style={{ padding: '10px 12px', borderRadius: 12, border: '1px solid #e5e7eb', background: 'white', fontWeight: 800 }}>
          {showAdd ? 'Close' : 'Add Task'}
        </button>
      </div>

      <ErrorBanner error={api.error} />

      <div style={{ marginTop: 14, background: 'white', border: '1px solid #e5e7eb', borderRadius: 16, padding: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <FilterSelect label="Status" value={filters.status} options={statuses} onChange={(v) => setFilters({ ...filters, status: v, page: 1 })} />
        <FilterSelect label="Priority" value={filters.priority} options={priorities} onChange={(v) => setFilters({ ...filters, priority: v, page: 1 })} />
        <FilterSelect label="Sort By" value={filters.sortBy} options={['createdAt', 'dueDate', 'priority']} onChange={(v) => setFilters({ ...filters, sortBy: v })} />
        <FilterSelect label="Direction" value={filters.sortDir} options={['desc', 'asc']} onChange={(v) => setFilters({ ...filters, sortDir: v })} />
      </div>

      {showAdd ? (
        <form onSubmit={addTask} style={{ marginTop: 14, background: 'white', border: '1px solid #e5e7eb', borderRadius: 16, padding: 14, display: 'grid', gap: 10 }}>
          <div style={{ fontWeight: 900 }}>New Task</div>
          <Field label="Title">
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Task title" />
          </Field>
          <Field label="Description">
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Optional details" rows={3} />
          </Field>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
            <Field label="Priority">
              <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                {priorities.filter(Boolean).map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </Field>
            <Field label="Status">
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                {statuses.filter(Boolean).map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="Due Date">
              <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
            </Field>
          </div>
          <button type="submit" disabled={api.loading} style={{ padding: '10px 12px', borderRadius: 12, border: '1px solid #111827', background: '#111827', color: 'white', fontWeight: 900 }}>
            {api.loading ? 'Creating...' : 'Create Task'}
          </button>
          <FormErrors errors={formErrors} />
        </form>
      ) : null}

      <div style={{ display: 'grid', gap: 12, marginTop: 14 }}>
        {tasks.map((t) => <TaskCard key={t.id} task={t} />)}
      </div>

      <Pagination page={meta.page} totalPages={meta.totalPages} onChange={(p) => setFilters({ ...filters, page: p })} />
    </div>
  );
}

function FilterSelect({ label, value, options, onChange }) {
  return (
    <label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 800, color: '#374151' }}>
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o || '_'} value={o}>{o || 'All'}</option>
        ))}
      </select>
    </label>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ display: 'grid', gap: 6 }}>
      <label style={{ fontSize: 13, fontWeight: 800 }}>{label}</label>
      {children}
    </div>
  );
}
