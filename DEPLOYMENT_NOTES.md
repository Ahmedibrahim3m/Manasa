# ChemistryPro — Deployment notes

## Local demo
- Keep your original `data/` folder and `.env.local` file when replacing source files. They contain local database records, uploads, and environment-specific settings.
- Back up `data/chemistrypro.sqlite` before first launch. The app automatically adds the new `course_id` column to the existing `videos` table.
- Run `npm install`, then `npm run lint`, then `npm run dev` (or `START.bat` on Windows).

## Vercel: not production-ready yet
This version still uses local SQLite (`data/chemistrypro.sqlite`) and writes uploaded videos/avatar files to `data/uploads/`. Vercel Functions have a read-only filesystem apart from temporary `/tmp`; local writes there are not durable or shared between function instances. The SQLite file and uploads must not be treated as persistent production storage.

The current admin video upload also posts the file through a Route Handler. Vercel Function request bodies have a 4.5 MB limit, so the current 500 MB local upload limit does not apply on Vercel and large uploads will fail.

Before production deployment:
1. Move student/account, exam, mistake-bank and video metadata to a hosted relational database (PostgreSQL).
2. Move video and avatar files to durable object storage. Use authenticated/private storage or signed delivery if videos are restricted to enrolled students.
3. Use direct/client uploads for large video files instead of passing them through a Vercel Function.
4. Set a unique strong `SESSION_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in Vercel Environment Variables; do not deploy the development defaults.
5. Test registration, login, role checks, data persistence, file access, exam attempts and deletion against the production storage.

Useful official docs:
- Vercel Function filesystem: https://vercel.com/docs/functions/runtimes
- Vercel Blob: https://vercel.com/docs/vercel-blob
- Vercel Blob client uploads: https://vercel.com/docs/vercel-blob/client-upload
