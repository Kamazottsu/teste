
Kamasttet Academy — Full MVP (Integrated)

O que está incluso:
- Next.js app (Feed, Upload, Plans, Schedule, Profile, Chat mock)
- NextAuth placeholders (Google, GitHub, Discord)
- Stripe endpoints (create-checkout-session + webhook)
- Mock storage using JSON files in /data (demo only)

Deploy steps:
1) Extract this ZIP. Create a new GitHub repository and upload all files (do not upload the ZIP).
2) On Vercel, import the repository (New Project → Import).
3) Environment variables on Vercel (Project Settings → Environment Variables):
   - NEXTAUTH_URL = https://<your-project>.vercel.app
   - NEXTAUTH_SECRET = (generate a random string)
   - GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET (optional)
   - GITHUB_ID / GITHUB_SECRET (optional)
   - DISCORD_CLIENT_ID / DISCORD_CLIENT_SECRET (optional)
   - STRIPE_SECRET = sk_test_xxx
   - STRIPE_WEBHOOK_SECRET = (from Stripe dashboard)
   - SUCCESS_URL = https://<your-project>.vercel.app/success
   - CANCEL_URL = https://<your-project>.vercel.app/cancel
4) Deploy. Test pages: /feed, /upload, /planos, /schedule, /auth/login, /profile
Notes:
- JSON files on Vercel are ephemeral; for production use a DB (Postgres/Supabase).
- Replace placeholder media in /public/media with real files.
- I can next integrate Prisma + Postgres and wire NextAuth Adapter for persistent users.
