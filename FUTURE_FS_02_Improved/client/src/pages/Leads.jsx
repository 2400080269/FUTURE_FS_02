import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Filter, Search, Trash2 } from 'lucide-react';
import Layout from '../components/Layout.jsx';
import api from '../services/api.js';

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [filters, setFilters] = useState({ status: '', source: '', search: '' });

  async function loadLeads() {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => value && params.append(key, value));
    const res = await api.get(`/leads?${params.toString()}`);
    setLeads(res.data);
  }

  useEffect(() => { loadLeads(); }, []);

  async function deleteLead(id) {
    if (!confirm('Delete this lead?')) return;
    await api.delete(`/leads/${id}`);
    loadLeads();
  }

  async function updateStatus(id, status) {
    await api.patch(`/leads/${id}/status`, { status });
    loadLeads();
  }

  function exportCSV() {
    const header = ['Name', 'Email', 'Phone', 'Source', 'Status'];
    const rows = leads.map(lead => [lead.name, lead.email, lead.phone, lead.source, lead.status]);
    const csv = [header, ...rows].map(row => row.map(value => `"${String(value || '').replaceAll('"', '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leadflow-crm-leads.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Layout>
      <div className="page-header row-between">
        <div>
          <span className="eyebrow">Lead Database</span>
          <h1>Manage Leads</h1>
          <p>Search, filter, update status, export data, and manage follow-ups.</p>
        </div>
        <div className="header-actions">
          <button className="ghost-btn" onClick={exportCSV}><Download size={16} /> Export CSV</button>
          <Link className="primary-btn" to="/add-lead">Add Lead</Link>
        </div>
      </div>

      <div className="filters glass-card">
        <label className="search-box"><Search size={17} /><input placeholder="Search name, email, phone" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} /></label>
        <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All Status</option><option>New</option><option>Contacted</option><option>Converted</option>
        </select>
        <select value={filters.source} onChange={(e) => setFilters({ ...filters, source: e.target.value })}>
          <option value="">All Sources</option><option>Website</option><option>Instagram</option><option>LinkedIn</option><option>Referral</option><option>Ads</option>
        </select>
        <button onClick={loadLeads}><Filter size={16} /> Apply</button>
      </div>

      <div className="table-card">
        <table>
          <thead><tr><th>Lead</th><th>Phone</th><th>Source</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {leads.map(lead => (
              <tr key={lead.id}>
                <td>
                  <div className="lead-cell"><span className="avatar">{lead.name?.charAt(0) || 'L'}</span><div><strong>{lead.name}</strong><small>{lead.email}</small></div></div>
                </td>
                <td>{lead.phone}</td>
                <td><span className="source-pill">{lead.source}</span></td>
                <td>
                  <select value={lead.status} onChange={(e) => updateStatus(lead.id, e.target.value)} className={`status-select ${lead.status?.toLowerCase()}`}>
                    <option>New</option><option>Contacted</option><option>Converted</option>
                  </select>
                </td>
                <td className="actions">
                  <Link to={`/lead/${lead.id}`}>View</Link>
                  <Link to={`/edit-lead/${lead.id}`}>Edit</Link>
                  <button title="Delete" onClick={() => deleteLead(lead.id)}><Trash2 size={15} /></button>
                </td>
              </tr>
            ))}
            {leads.length === 0 && <tr><td colSpan="5" className="empty">No leads found</td></tr>}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
