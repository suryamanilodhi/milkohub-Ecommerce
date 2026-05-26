# Lactora

Smart Dairy Commerce Platform.

Lactora is a full-stack dairy ecommerce marketplace for customers, vendors, and admins. It helps buyers discover fresh dairy, sellers manage catalogues and orders, and admins operate the marketplace from one clean platform. The frontend is built with Next.js, React, Redux Toolkit, Tailwind CSS, and Framer Motion. The backend is an Express API using Prisma and PostgreSQL.

## Features

- Customer product browsing, search, cart, checkout, COD, and Razorpay flow.
- Vendor registration, dashboard, inventory upload, stock tracking, and order visibility.
- Admin dashboard for marketplace metrics, vendors, products, orders, and notifications.
- Authentication with JWT, role guards, order notifications, and optional SMTP email.

## Setup

Install frontend dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
cd backend
npm install
```

Create backend environment values:

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env` with local PostgreSQL, JWT, admin, mail, and payment settings.

For real order emails, configure SMTP in `backend/.env`. With Gmail, enable 2-Step
Verification, create an App Password, then use:

```env
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-16-character-google-app-password"
SMTP_FROM="Lactora <your-email@gmail.com>"
```

Test email delivery after filling those values:

```bash
cd backend
npm run mail:test -- your-email@gmail.com
```

## Development

Run the frontend:

```bash
npm run dev
```

Run the backend in another terminal:

```bash
cd backend
npm run dev
```

The frontend defaults to `http://localhost:3000` and the backend defaults to `http://localhost:5000`.

## Verification

```bash
npm run lint
npm run build
cd backend
npx tsc --noEmit
```

## Free Deployment

Recommended free setup for a portfolio deployment:

- Frontend: Vercel Hobby project from this repository root.
- Backend: Render free web service from the `backend` directory.
- Database: Neon free PostgreSQL project.

### 1. Create the production database

Create a Neon PostgreSQL project and copy its pooled connection string. Use that
value as `DATABASE_URL` in the Render backend service.

### 2. Deploy the backend on Render

Create a new Render web service connected to this repository.

Use these settings:

```text
Root Directory: backend
Build Command: npm install && npm run build && npm run db:deploy
Start Command: npm start
```

Add these environment variables in Render:

```env
DATABASE_URL="your-neon-pooled-postgres-url"
JWT_SECRET="long-random-secret"
ADMIN_SIGNUP_SECRET="long-random-admin-secret"
FRONTEND_URL="https://your-vercel-app.vercel.app"
ADMIN_EMAIL="your-email@example.com"
SMTP_HOST=""
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=""
SMTP_PASS=""
SMTP_FROM="Lactora <no-reply@example.com>"
RAZORPAY_KEY_ID=""
RAZORPAY_KEY_SECRET=""
```

After deploy, confirm the API health URL works:

```text
https://your-render-service.onrender.com/api/health
```

### 3. Deploy the frontend on Vercel

Import this repository in Vercel with the project root as the root directory.

Add this environment variable:

```env
NEXT_PUBLIC_API_URL="https://your-render-service.onrender.com"
```

Deploy once. Then copy the Vercel URL and update Render's `FRONTEND_URL` with it.
Redeploy the backend after changing `FRONTEND_URL`.

### 4. Resume line

```text
Built and deployed Lactora, a full-stack dairy ecommerce marketplace using Next.js,
Express, Prisma, PostgreSQL, JWT auth, vendor/admin dashboards, and production
deployment on Vercel, Render, and Neon.
```
