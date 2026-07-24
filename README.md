# 🚀 RenewCred Content Management System (CMS)

![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-Styling-teal)
![Docker](https://img.shields.io/badge/Docker-Ready-blue)

A decoupled, production-ready headless CMS architecture for managing dynamic web content, structured technical documentation, nested lists, dynamic data tables, and mathematical LaTeX equations.

---

## ✨ Features

- **Block-Based Content Editing**: Store and render content as structured blocks (Header, Paragraph, Table, Grid, Tech Doc, etc.) instead of flat HTML.
- **LaTeX Math Rendering**: Formally verified LaTeX equations rendered via KaTeX with zero layout shift.
- **Dynamic Frontend Integration**: A public frontend that dynamically renders content based on backend configurations.
- **Secure Architecture**: JWT-based stateless authentication, bcrypt password hashing, and strict CORS policies.
- **Containerized**: Fully Dockerized with Docker Compose for seamless setup.

---

## 🔗 Live Deployments (Vercel)

- 🛡️ **Admin Dashboard**: [https://content-management-system-cms-nine.vercel.app/](https://content-management-system-cms-nine.vercel.app/)
- 🌐 **Public Website**: `[https://your-public-frontend.vercel.app/](https://your-public-frontend.vercel.app/)` *(Please replace this with your actual public frontend Vercel URL)*

---

## 🚀 Quick Start & Seed Credentials

To access the Admin Dashboard out-of-the-box, use the following seeded credentials:

- **Email**: `admin@renewcred.com`
- **Username**: `admin`
- **Password**: `Admin123!`

---

## 📁 Repository Structure

```text
cms-assignment/
├── docker-compose.yml       # Orchestrates MongoDB, Express Backend, Admin App, and Public App
├── .env.example             # Environment template
├── README.md                # Technical Documentation
│
├── backend/                 # Node.js + Express.js Headless API
│   ├── src/
│   │   ├── config/          # MongoDB Connection setup
│   │   ├── controllers/     # Auth & Page/Block CRUD controllers
│   │   ├── middleware/      # JWT Bearer Token Security guard
│   │   ├── models/          # User & Block-based Page Schemas (Mongoose)
│   │   ├── routes/          # API v1 Express Router
│   │   ├── seed.js          # Database Seeder (Populates default Admin & pages)
│   │   └── server.js        # Server launch entry point
│   ├── package.json
│   └── Dockerfile
│
├── admin-frontend/          # Admin CMS Dashboard (Vite + React + Redux Toolkit + Tailwind)
│   ├── src/
│   │   ├── components/      # Navbar, Sidebar, Block Editors (Math, Table, List, etc.)
│   │   ├── pages/           # LoginPage, DashboardPage, PageEditorPage
│   │   ├── store/           # Redux Toolkit store (authSlice, pagesSlice)
│   │   └── utils/           # Axios HTTP instance with JWT interceptors
│   ├── package.json
│   └── Dockerfile
│
└── public-frontend/         # Public Web Layout (Vite + React + KaTeX + Redux Toolkit)
    ├── src/
    │   ├── components/      # Header, Footer, BlockRenderer (LaTeX & Block Parser)
    │   ├── pages/           # DynamicPage, NotFoundPage
    │   └── store/           # Redux Toolkit store (publicPagesSlice)
    ├── package.json
    └── Dockerfile
```

---

## 🛠️ Step-by-Step Execution Guide

### Option 1: Run with Docker Compose (Recommended)

1. Ensure **Docker Desktop** is running on your machine.
2. Run the following command in the root directory:
   ```bash
   docker-compose up --build
   ```
3. Open your browser:
   - 🌐 **Public Website**: [http://localhost:3000](http://localhost:3000)
   - 🛡️ **Admin Dashboard**: [http://localhost:3001](http://localhost:3001)
   - ⚙️ **Express REST API**: [http://localhost:5000/api/v1/pages](http://localhost:5000/api/v1/pages)

### Option 2: Local Development Setup (Manual)

#### 1. Setup Backend & Seed Database
```bash
cd backend
npm install
npm run seed     # Populates default admin and demo carbon offset pages
npm run dev      # Starts backend API on http://localhost:5000
```

#### 2. Start Admin Dashboard
```bash
cd admin-frontend
npm install
npm run dev      # Runs admin app on http://localhost:3001
```

#### 3. Start Public Website
```bash
cd public-frontend
npm install
npm run dev      # Runs public app on http://localhost:3000
```

---

## 🎯 Key Architectural Decisions

### 1. Block-Based Content Strategy over Flat HTML
Raw HTML stored in databases creates security vulnerabilities (XSS) and rigid styling locks. Instead, content is stored as an array of typed, structured **Blocks**:
- `header`: Title text & semantic level (H1-H4).
- `paragraph`: Body text with support for inline LaTeX math delimiters (`$E=mc^2$`).
- `equation`: Formally verified LaTeX equations rendered via KaTeX (`BlockMath` / `InlineMath`).
- `list`: Hierarchical bullet & numbered lists with unlimited child sub-item depth.
- `table`: 2D tabular matrix with headers, caption, and real-time interactive search filtering.
- `hero`: Dynamic landing page banner with statistical counters and CTA buttons.
- `grid`: Multi-card grid layouts with customizable icons and tags.
- `tech_doc`: Syntax-highlighted technical code documentation with implementation constraints.

### 2. State Management Boundary (Redux Toolkit vs Local State)
- **Redux Toolkit**: Holds global authentication sessions, cached token lifecycle, active administrative pages, and API fetch state.
- **Local Component State**: Handles transient inputs such as table search filtering, code copying states, block reordering drafts, and form inputs prior to dispatch.

### 3. LaTeX Math Rendering Engine
Integrated `katex` and `react-katex` to ensure mathematical notation is parsed with zero layout shift and high precision rendering.

---

## 🔒 Security Specifications
- Passwords hashed using `bcryptjs` with 10 salt rounds.
- Admin endpoints protected via stateless `jsonwebtoken` (7-day validity).
- Global CORS configured for strict request origin control.