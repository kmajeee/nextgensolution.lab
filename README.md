# NS Lab — Technology & Digital Innovation Website

Official full-stack web application for **NS Lab** (*Innovation Has No Limits.*), designed around the exact uploaded brand palette (`#DBDAD7` Warm Stone & `#222222` Obsidian Charcoal) and the original **NS' Lab** logo lockup.

## Project Structure

```
webiii/
├── frontend/   # React + Vite + TypeScript + Tailwind CSS + Framer Motion + GSAP + Lenis + Three.js
└── backend/    # Node.js + Express + MongoDB Atlas (Mongoose) + Zod + Nodemailer + Rate Limiting
```

## Quick Start

### 1. Backend API

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB Atlas URI and optional SMTP credentials
npm run dev
```

Health check endpoint: `http://localhost:5000/api/health`

### 2. Frontend App

```bash
cd frontend
cp .env.example .env
# Optionally configure official email, phone, and social URLs
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` requests automatically to `http://localhost:5000` during local development.

## Production Build

```bash
cd frontend
npm run build
```

## Security Notes

- Never commit `.env` files containing MongoDB credentials or SMTP app passwords.
- Contact submissions pass both frontend and backend Zod validation, honeypot spam checks, Helmet headers, CORS origin restrictions, and Express rate limiting.
- Official contact details and social media URLs are configurable via `frontend/.env` placeholders.
