# Ajwa Diagnostic Center

Next.js diagnostic center management application with PostgreSQL and Prisma.

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and configure `DATABASE_URL` for PostgreSQL.
3. Apply the database schema with `npm run db:migrate`.
4. Add demo roles, catalog entries, and the demo administrator with `npm run db:seed`.
5. Start the app with `npm run dev` and open `http://localhost:3000`.

## Demo admin login

- Email: `admin@ajwa.test`
- Password: `Admin@123`

The demo account is created by the seed command and will not work until the database has been migrated and seeded. Change the demo password before using this application in production.
# ajwa
