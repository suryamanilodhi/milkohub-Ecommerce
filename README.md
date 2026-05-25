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
