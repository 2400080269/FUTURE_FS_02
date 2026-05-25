import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Leads from './pages/Leads.jsx';
import LeadForm from './pages/LeadForm.jsx';
import LeadDetails from './pages/LeadDetails.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/leads" element={<ProtectedRoute><Leads /></ProtectedRoute>} />
      <Route path="/add-lead" element={<ProtectedRoute><LeadForm /></ProtectedRoute>} />
      <Route path="/edit-lead/:id" element={<ProtectedRoute><LeadForm /></ProtectedRoute>} />
      <Route path="/lead/:id" element={<ProtectedRoute><LeadDetails /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
