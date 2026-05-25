import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BarChart3, LogOut, PlusCircle, Users, Sparkles } from 'lucide-react';

export default function Layout({ children }) {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link to="/" className="brand">
          <span className="brand-icon">LF</span>
          <span>
            LeadFlow CRM
            <small>Client Lead Management</small>
          </span>
        </Link>
        <div className="sidebar-card">
          <Sparkles size={18} />
          <p>Future Interns Task 2</p>
          <strong>Mini CRM Dashboard</strong>
        </div>
        <nav>
          <NavLink to="/" className="nav-link"><BarChart3 size={18} /> Dashboard</NavLink>
          <NavLink to="/leads" className="nav-link"><Users size={18} /> Leads</NavLink>
          <NavLink to="/add-lead" className="nav-link"><PlusCircle size={18} /> Add Lead</NavLink>
        </nav>
        <button onClick={logout} className="logout"><LogOut size={18} /> Logout</button>
      </aside>
      <main className="main-content">{children}</main>
    </div>
  );
}
