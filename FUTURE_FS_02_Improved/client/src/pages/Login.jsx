import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import api from '../services/api.js';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: 'admin@crm.com', password: 'admin123' });
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  }

  return (
    <main className="login-page">
      <section className="login-visual">
        <span className="eyebrow">Future Interns • Task 2</span>
        <h1>LeadFlow CRM</h1>
        <p>A professional full stack dashboard to manage client leads, status tracking, follow-ups, and conversions.</p>
        <div className="login-points">
          <span><ShieldCheck size={18} /> Secure admin access</span>
          <span><ShieldCheck size={18} /> CRUD lead management</span>
          <span><ShieldCheck size={18} /> Notes & follow-ups</span>
        </div>
      </section>
      <form onSubmit={handleSubmit} className="login-card">
        <div className="login-logo">LF</div>
        <h2>Admin Login</h2>
        <p>Use the demo credentials to access the dashboard.</p>
        {error && <div className="error">{error}</div>}
        <label><Mail size={17} /><input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></label>
        <label><LockKeyhole size={17} /><input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /></label>
        <button type="submit">Login to Dashboard</button>
        <small>Email: admin@crm.com • Password: admin123</small>
      </form>
    </main>
  );
}
