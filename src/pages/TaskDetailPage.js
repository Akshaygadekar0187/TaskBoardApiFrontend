import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useApi from '../hooks/useApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';
import PriorityBadge from '../components/PriorityBadge';
import StatusPill from '../components/StatusPill';
import FormErrors from '../components/FormErrors';
import { useNotification } from '../context/NotificationContext';

const priorities = ['Low', 'Medium', 'High', 'Critical'];
const statuses = ['Todo', 'InProgress', 'Review', 'Done'];

export default function TaskDetailPage() {
  const { taskId } = useParams();
  const nav = useNavigate();
  const api = useApi();
  const { notify } = useNotification();

  const [task, setTask] = useState(null);
  const [form, setForm] = useState(null);
  const [formErrors, setFormErrors] = useState(null);

  const [comment, setComment] = useState({ author: '', body: '' });
  const [commentErrors, setCommentErrors] = useState(null);

  const load = () => api.get(`/api/tasks/${taskId}`).then((t) => { setTask(t); setForm({ ...t, dueDate: t.dueDate ? t.dueDate.slice(0,10) : '' }); }).catch(() => {});

  useEffect(() => { load(); }, [taskId]);

  const save = async (e) => {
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
      await api.put(`/api/tasks/${taskId}`, payload);
      notify('success', 'Task updated');
      load();
    } catch (err) {
      if (err?.errors) setFormErrors(err.errors);
      else notify('error', err.message || 'Failed to update task');
    }
  };

  const removeTask = async () => {
    const ok = window.confirm('Delete this task? This will also delete its comments.');
    if (!ok) return;
    try {
      await api.del(`/api/tasks/${taskId}`);
      notify('success', 'Task deleted');
      nav(-1);
    } catch (err) {
      notify('error', err.message || 'Failed to delete task');
    }
  };

  const addComment = async (e) => {
    e.preventDefault();
    setCommentErrors(null);
    try {
      await api.post(`/api/tasks/${taskId}/comments`, { author: comment.author, body: comment.body });
      notify('success', 'Comment added');
      setComment({ author: '', body: '' });
      load();
    } catch (err) {
      if (err?.errors) setCommentErrors(err.errors);
      else notify('error', err.message || 'Failed to add comment');
    }
  };

  const deleteComment = async (id) => {
    const ok = window.confirm('Delete this comment?');
    if (!ok) return;
    try {
      await api.del(`/api/comments/${id}`);
      notify('success', 'Comment deleted');
      load();
    } catch (err) {
      notify('error', err.message || 'Failed to delete comment');
    }
  };

  if (api.loading && !task) return <LoadingSpinner label="Loading task" />;

  return (
    <div>
      <h1 style={{ fontSize: 22, fontWeight: 900, color: '#111827' }}>Task Detail</h1>
      <p style={{ color: '#6b7280', marginTop: 6 }}>Edit the task and manage its comments.</p>

      <ErrorBanner error={api.error} />

      {task && form ? (
        <div style={{ display: 'grid', gap: 12, marginTop: 14 }}>
          <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: 16, padding: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ fontWeight: 900, fontSize: 16 }}>{task.title}</div>
                <PriorityBadge value={task.priority} />
                <StatusPill value={task.status} />
              </div>
              <button onClick={removeTask} style={{ padding: '8px 10px', borderRadius: 12, border: '1px solid #fecaca', background: '#fee2e2', color: '#991b1b', fontWeight: 900 }}>
                Delete Task
              </button>
            </div>

            <form onSubmit={save} style={{ marginTop: 12, display: 'grid', gap: 10 }}>
              <Field label="Title">
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </Field>
              <Field label="Description">
                <textarea rows={4} value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </Field>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
                <Field label="Priority">
                  <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                    {priorities.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </Field>
                <Field label="Status">
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </Field>
                <Field label="Due Date">
                  <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
                </Field>
              </div>
              <button type="submit" disabled={api.loading} style={{ padding: '10px 12px', borderRadius: 12, border: '1px solid #111827', background: '#111827', color: 'white', fontWeight: 900 }}>
                {api.loading ? 'Saving...' : 'Save'}
              </button>
              <FormErrors errors={formErrors} />
            </form>
          </div>

          <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: 16, padding: 14 }}>
            <div style={{ fontWeight: 900, marginBottom: 10 }}>Comments</div>
            <form onSubmit={addComment} style={{ display: 'grid', gap: 10 }}>
              <Field label="Author">
                <input value={comment.author} onChange={(e) => setComment({ ...comment, author: e.target.value })} placeholder="Your name" />
              </Field>
              <Field label="Body">
                <textarea value={comment.body} onChange={(e) => setComment({ ...comment, body: e.target.value })} rows={3} placeholder="Write a comment" />
              </Field>
              <button type="submit" disabled={api.loading} style={{ padding: '10px 12px', borderRadius: 12, border: '1px solid #e5e7eb', background: '#f9fafb', fontWeight: 900 }}>
                Add Comment
              </button>
              <FormErrors errors={commentErrors} />
            </form>

            <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
              {(task.comments || []).map((c) => (
                <div key={c.id} style={{ border: '1px solid #e5e7eb', borderRadius: 14, padding: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                    <div>
                      <div style={{ fontWeight: 900 }}>{c.author}</div>
                      <div style={{ color: '#6b7280', fontSize: 12 }}>{new Date(c.createdAt).toLocaleString()}</div>
                    </div>
                    <button onClick={() => deleteComment(c.id)} style={{ padding: '6px 10px', borderRadius: 12, border: '1px solid #fecaca', background: '#fee2e2', color: '#991b1b', fontWeight: 900 }}>
                      Delete
                    </button>
                  </div>
                  <div style={{ marginTop: 8, color: '#374151' }}>{c.body}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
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
