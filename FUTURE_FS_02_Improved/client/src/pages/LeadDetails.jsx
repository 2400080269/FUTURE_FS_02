import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import api from '../services/api.js';

export default function LeadDetails() {
  const { id } = useParams();
  const [lead, setLead] = useState(null);
  const [note, setNote] = useState('');

  async function loadLead() {
    const res = await api.get(`/leads/${id}`);
    setLead(res.data);
  }

  useEffect(() => { loadLead(); }, [id]);

  async function addNote(e) {
    e.preventDefault();
    if (!note.trim()) return;
    await api.post(`/leads/${id}/notes`, { note });
    setNote('');
    loadLead();
  }

  if (!lead) return <Layout><p>Loading...</p></Layout>;

  return (
    <Layout>
      <div className="page-header"><h1>{lead.name}</h1><p>{lead.email} • {lead.phone}</p></div>
      <div className="details-grid">
        <section className="info-card">
          <h2>Lead Information</h2>
          <p><b>Source:</b> {lead.source}</p>
          <p><b>Status:</b> {lead.status}</p>
          <p><b>Created:</b> {new Date(lead.createdAt).toLocaleString()}</p>
        </section>
        <section className="info-card">
          <h2>Add Follow-up Note</h2>
          <form onSubmit={addNote} className="note-form">
            <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Example: Called client, follow-up tomorrow" />
            <button type="submit">Add Note</button>
          </form>
        </section>
      </div>
      <section className="info-card">
        <h2>Notes</h2>
        {lead.notes.map(n => <div className="note" key={n.id}><p>{n.note}</p><small>{new Date(n.createdAt).toLocaleString()}</small></div>)}
        {lead.notes.length === 0 && <p>No notes yet.</p>}
      </section>
    </Layout>
  );
}
