# Ajwa Diagnostic Center

Next.js diagnostic center management application with PostgreSQL and Prisma.

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`.
3. Start the app with `npm run dev` and open `http://localhost:3000`.

### Database-free interactive demo

Development defaults to demo mode, using sample patients, tests, orders, reports, doctors, and expenses without PostgreSQL. Demo changes stay in memory and reset when the development server restarts. Use `admin@ajwa.test` / `Admin@123` to sign in.

To explicitly enable demo mode in PowerShell:

```powershell
$env:DEMO_MODE = "true"
npm run dev
```

For a database-backed development setup, set `DEMO_MODE=false` in `.env`, configure `DATABASE_URL`, apply the schema with `npm run db:migrate`, and load the demo account and catalog with `npm run db:seed`.

## Demo admin login

- Email: `admin@ajwa.test`
- Password: `Admin@123`

The demo account is available in database-free demo mode or is created by the seed command for a database-backed setup. Change the demo password before using this application in production.
# ajwa
