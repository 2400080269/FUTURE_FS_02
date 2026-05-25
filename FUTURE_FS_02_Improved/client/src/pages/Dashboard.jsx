import { useEffect, useMemo, useState } from 'react';
import { Activity, BadgeCheck, Clock3, Target, TrendingUp, Users } from 'lucide-react';
import Layout from '../components/Layout.jsx';
import api from '../services/api.js';

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, newLeads: 0, contacted: 0, converted: 0 });
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    api.get('/dashboard').then(res => setStats(res.data));
    api.get('/leads').then(res => setLeads(res.data));
  }, []);

  const conversionRate = useMemo(() => {
    const total = Number(stats.total) || 0;
    return total ? Math.round(((Number(stats.converted) || 0) / total) * 100) : 0;
  }, [stats]);

  const sourceData = useMemo(() => {
    const counts = leads.reduce((acc, lead) => {
      acc[lead.source] = (acc[lead.source] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts).map(([source, count]) => ({ source, count }));
  }, [leads]);

  const recentLeads = leads.slice(0, 5);
  const maxSource = Math.max(1, ...sourceData.map(item => item.count));

  return (
    <Layout>
      <section className="hero-panel">
        <div>
          <span className="eyebrow">Full Stack Web Development • Task 2</span>
          <h1>Client Lead Management System</h1>
          <p>A clean Mini CRM to capture, track, update, and convert business leads from websites, social media, ads, and referrals.</p>
          <div className="hero-actions">
            <a className="primary-btn" href="/leads">Manage Leads</a>
            <a className="ghost-btn" href="/add-lead">Add New Lead</a>
          </div>
        </div>
        <div className="hero-metric">
          <span>Conversion Rate</span>
          <strong>{conversionRate}%</strong>
          <small>{stats.converted || 0} converted out of {stats.total || 0} leads</small>
        </div>
      </section>

      <div className="stats-grid">
        <StatCard icon={<Users />} label="Total Leads" value={stats.total || 0} tone="blue" />
        <StatCard icon={<Clock3 />} label="New Leads" value={stats.newLeads || 0} tone="amber" />
        <StatCard icon={<Activity />} label="Contacted" value={stats.contacted || 0} tone="purple" />
        <StatCard icon={<BadgeCheck />} label="Converted" value={stats.converted || 0} tone="green" />
      </div>

      <div className="dashboard-grid">
        <section className="info-card pipeline-card">
          <div className="section-title">
            <div>
              <h2>Sales Pipeline</h2>
              <p>Lead progress from enquiry to conversion.</p>
            </div>
            <Target size={24} />
          </div>
          <PipelineBar label="New" value={stats.newLeads || 0} total={stats.total || 1} />
          <PipelineBar label="Contacted" value={stats.contacted || 0} total={stats.total || 1} />
          <PipelineBar label="Converted" value={stats.converted || 0} total={stats.total || 1} />
        </section>

        <section className="info-card">
          <div className="section-title">
            <div>
              <h2>Lead Sources</h2>
              <p>Where your enquiries are coming from.</p>
            </div>
            <TrendingUp size={24} />
          </div>
          {sourceData.length ? sourceData.map(item => (
            <div className="source-row" key={item.source}>
              <span>{item.source}</span>
              <div><i style={{ width: `${(item.count / maxSource) * 100}%` }} /></div>
              <strong>{item.count}</strong>
            </div>
          )) : <p className="muted">No source data yet.</p>}
        </section>
      </div>

      <section className="info-card">
        <div className="section-title">
          <div>
            <h2>Recent Leads</h2>
            <p>Latest enquiries added to your CRM.</p>
          </div>
          <a href="/leads" className="small-link">View all</a>
        </div>
        <div className="recent-list">
          {recentLeads.map(lead => (
            <div className="recent-item" key={lead.id}>
              <div className="avatar">{lead.name?.charAt(0) || 'L'}</div>
              <div>
                <strong>{lead.name}</strong>
                <span>{lead.email}</span>
              </div>
              <em className={`badge ${lead.status?.toLowerCase()}`}>{lead.status}</em>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}

function StatCard({ icon, label, value, tone }) {
  return (
    <div className={`stat-card ${tone}`}>
      <div className="stat-icon">{icon}</div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function PipelineBar({ label, value, total }) {
  const percentage = Math.round((Number(value) / Number(total)) * 100) || 0;
  return (
    <div className="pipeline-row">
      <div><span>{label}</span><strong>{value}</strong></div>
      <div className="progress"><i style={{ width: `${percentage}%` }} /></div>
      <small>{percentage}%</small>
    </div>
  );
}
