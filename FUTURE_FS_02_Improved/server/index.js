const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const db = require('./db');
const auth = require('./middleware');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'future_interns_secret_key';

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Mini CRM API is running' });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

  db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    if (!user) return res.status(401).json({ message: 'Invalid email or password' });

    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid email or password' });

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: user.id, email: user.email } });
  });
});

app.get('/api/dashboard', auth, (req, res) => {
  const query = `
    SELECT
      COUNT(*) AS total,
      SUM(CASE WHEN status = 'New' THEN 1 ELSE 0 END) AS newLeads,
      SUM(CASE WHEN status = 'Contacted' THEN 1 ELSE 0 END) AS contacted,
      SUM(CASE WHEN status = 'Converted' THEN 1 ELSE 0 END) AS converted
    FROM leads
  `;
  db.get(query, [], (err, stats) => {
    if (err) return res.status(500).json({ message: 'Failed to load dashboard' });
    res.json(stats);
  });
});

app.get('/api/leads', auth, (req, res) => {
  const { status, source, search } = req.query;
  let query = 'SELECT * FROM leads WHERE 1=1';
  const params = [];

  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }
  if (source) {
    query += ' AND source = ?';
    params.push(source);
  }
  if (search) {
    query += ' AND (name LIKE ? OR email LIKE ? OR phone LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  query += ' ORDER BY createdAt DESC';

  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ message: 'Failed to fetch leads' });
    res.json(rows);
  });
});

app.get('/api/leads/:id', auth, (req, res) => {
  db.get('SELECT * FROM leads WHERE id = ?', [req.params.id], (err, lead) => {
    if (err) return res.status(500).json({ message: 'Failed to fetch lead' });
    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    db.all('SELECT * FROM notes WHERE leadId = ? ORDER BY createdAt DESC', [req.params.id], (noteErr, notes) => {
      if (noteErr) return res.status(500).json({ message: 'Failed to fetch notes' });
      res.json({ ...lead, notes });
    });
  });
});

app.post('/api/leads', auth, (req, res) => {
  const { name, email, phone, source, status } = req.body;
  if (!name || !email || !source) return res.status(400).json({ message: 'Name, email, and source are required' });

  db.run(
    'INSERT INTO leads (name, email, phone, source, status) VALUES (?, ?, ?, ?, ?)',
    [name, email, phone || '', source, status || 'New'],
    function (err) {
      if (err) return res.status(500).json({ message: 'Failed to create lead' });
      res.status(201).json({ id: this.lastID, name, email, phone, source, status: status || 'New' });
    }
  );
});

app.put('/api/leads/:id', auth, (req, res) => {
  const { name, email, phone, source, status } = req.body;
  db.run(
    'UPDATE leads SET name = ?, email = ?, phone = ?, source = ?, status = ? WHERE id = ?',
    [name, email, phone || '', source, status, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ message: 'Failed to update lead' });
      if (this.changes === 0) return res.status(404).json({ message: 'Lead not found' });
      res.json({ message: 'Lead updated successfully' });
    }
  );
});

app.patch('/api/leads/:id/status', auth, (req, res) => {
  const { status } = req.body;
  db.run('UPDATE leads SET status = ? WHERE id = ?', [status, req.params.id], function (err) {
    if (err) return res.status(500).json({ message: 'Failed to update status' });
    res.json({ message: 'Status updated successfully' });
  });
});

app.delete('/api/leads/:id', auth, (req, res) => {
  db.run('DELETE FROM leads WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ message: 'Failed to delete lead' });
    res.json({ message: 'Lead deleted successfully' });
  });
});

app.post('/api/leads/:id/notes', auth, (req, res) => {
  const { note } = req.body;
  if (!note) return res.status(400).json({ message: 'Note is required' });

  db.run('INSERT INTO notes (leadId, note) VALUES (?, ?)', [req.params.id, note], function (err) {
    if (err) return res.status(500).json({ message: 'Failed to add note' });
    res.status(201).json({ id: this.lastID, leadId: req.params.id, note });
  });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
