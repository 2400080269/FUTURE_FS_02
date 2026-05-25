const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');

const db = new sqlite3.Database('./crm.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    source TEXT NOT NULL,
    status TEXT DEFAULT 'New',
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    leadId INTEGER NOT NULL,
    note TEXT NOT NULL,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(leadId) REFERENCES leads(id) ON DELETE CASCADE
  )`);

  const hashedPassword = bcrypt.hashSync('admin123', 10);
  db.run(`INSERT OR IGNORE INTO users (email, password) VALUES (?, ?)`, ['admin@crm.com', hashedPassword]);

  db.get('SELECT COUNT(*) AS count FROM leads', [], (err, row) => {
    if (!err && row.count === 0) {
      const sampleLeads = [
        ['Rahul Kumar', 'rahul@example.com', '9876543210', 'Website', 'New'],
        ['Priya Sharma', 'priya@example.com', '9876501234', 'Instagram', 'Contacted'],
        ['Aman Verma', 'aman@example.com', '9123456789', 'LinkedIn', 'Converted']
      ];
      sampleLeads.forEach(lead => {
        db.run('INSERT INTO leads (name, email, phone, source, status) VALUES (?, ?, ?, ?, ?)', lead);
      });
    }
  });
});

module.exports = db;
