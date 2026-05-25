# FUTURE_FS_02 - Client Lead Management System (Mini CRM)

A professional full stack Mini CRM built for the **Future Interns Full Stack Web Development Internship - Task 2**.

## Features

- Secure admin login with JWT authentication
- Dashboard cards for total, new, contacted, and converted leads
- Conversion rate and sales pipeline progress
- Lead source analytics
- Add, edit, delete, search, and filter leads
- Lead status updates: New, Contacted, Converted
- Follow-up notes for each lead
- CSV export for lead data
- Responsive modern UI

## Tech Stack

**Frontend:** React.js, Vite, CSS, Lucide React  
**Backend:** Node.js, Express.js  
**Database:** SQLite  
**Authentication:** JWT + bcrypt

## Demo Login

Email: `admin@crm.com`  
Password: `admin123`

## Run Locally

### 1. Start Backend

```bash
cd server
npm install
npm start
```

Backend runs on:

```text
http://localhost:5000
```

### 2. Start Frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## Project Structure

```text
FUTURE_FS_02
├── client
│   └── src
│       ├── components
│       ├── pages
│       └── services
└── server
    ├── db.js
    ├── index.js
    └── middleware.js
```

## Internship Task

Task 2: Client Lead Management System (Mini CRM)

Built by: Bhimanadula Mani Bhushan
