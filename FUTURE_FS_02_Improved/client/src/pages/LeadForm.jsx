import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import api from '../services/api.js';

export default function LeadForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', source: 'Website', status: 'New' });

  useEffect(() => {
    if (id) api.get(`/leads/${id}`).then(res => setForm({
      name: res.data.name, email: res.data.email, phone: res.data.phone, source: res.data.source, status: res.data.status
    }));
  }, [id]);

  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault();
    if (id) await api.put(`/leads/${id}`, form);
    else await api.post('/leads', form);
    navigate('/leads');
  }

  return (
    <Layout>
      <div className="page-header"><h1>{id ? 'Edit Lead' : 'Add Lead'}</h1><p>Enter client lead details.</p></div>
      <form className="form-card" onSubmit={submit}>
        <label>Name</label><input name="name" value={form.name} onChange={change} required />
        <label>Email</label><input name="email" value={form.email} onChange={change} type="email" required />
        <label>Phone</label><input name="phone" value={form.phone} onChange={change} />
        <label>Source</label>
        <select name="source" value={form.source} onChange={change}><option>Website</option><option>Instagram</option><option>LinkedIn</option><option>Referral</option><option>Ads</option></select>
        <label>Status</label>
        <select name="status" value={form.status} onChange={change}><option>New</option><option>Contacted</option><option>Converted</option></select>
        <button type="submit">{id ? 'Update Lead' : 'Create Lead'}</button>
      </form>
    </Layout>
  );
}
