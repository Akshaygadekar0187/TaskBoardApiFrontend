import React, { useEffect, useState } from 'react';
import useApi from '../hooks/useApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';

export default function DashboardPage() {
  const api = useApi();
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/api/dashboard')
      .then(setData)
      .catch(() => {});
  }, []);

  if (api.loading && !data) return <LoadingSpinner label="Loading dashboard" />;

  return (
    <div>
      <h1 style={{ fontSize: 22, fontWeight: 900, color: '#111827' }}>Dashboard</h1>
      <p style={{ color: '#6b7280', marginTop: 6 }}>Summary across all projects and tasks.</p>

      <ErrorBanner error={api.error} />

      {data ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginTop: 14 }}>
          <Card title="Total Projects" value={data.totalProjects} />
          <Card title="Total Tasks" value={data.totalTasks} />
          <Card title="Overdue" value={data.overdueCount} highlight={data.overdueCount > 0} />
          <Card title="Due within 7 days" value={data.dueWithin7DaysCount} />

          <div style={{ gridColumn: '1 / -1', background: 'white', border: '1px solid #e5e7eb', borderRadius: 16, padding: 14 }}>
            <div style={{ fontWeight: 900, marginBottom: 10 }}>Tasks by Status</div>
            <StatusBar label="Todo" value={data.tasksByStatus.Todo} total={data.totalTasks} color="#6b7280" />
            <StatusBar label="InProgress" value={data.tasksByStatus.InProgress} total={data.totalTasks} color="#2563eb" />
            <StatusBar label="Review" value={data.tasksByStatus.Review} total={data.totalTasks} color="#f59e0b" />
            <StatusBar label="Done" value={data.tasksByStatus.Done} total={data.totalTasks} color="#16a34a" />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Card({ title, value, highlight }) {
  return (
    <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: 16, padding: 14 }}>
      <div style={{ color: '#6b7280', fontWeight: 800, fontSize: 12, textTransform: 'uppercase' }}>{title}</div>
      <div style={{ fontSize: 26, fontWeight: 950, marginTop: 6, color: highlight ? '#dc2626' : '#111827' }}>{value}</div>
    </div>
  );
}

function StatusBar({ label, value, total, color }) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div style={{ display: 'grid', gap: 6, marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#374151', fontWeight: 700 }}>
        <span>{label}</span>
        <span>{value} ({pct}%)</span>
      </div>
      <div style={{ width: '100%', height: 10, background: '#f3f4f6', borderRadius: 999 }}>
        <div style={{ width: `${pct}%`, height: 10, background: color, borderRadius: 999 }} />
      </div>
    </div>
  );
}
