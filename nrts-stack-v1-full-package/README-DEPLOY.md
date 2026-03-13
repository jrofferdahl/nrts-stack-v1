# NRTS STACK v1 — Full Package

This package provides a deployable NRTS website stack using:
- Next.js
- Vercel
- Supabase
- Resend

## Included in v1
- Public marketing website pages
- Request Support form
- API route to validate and save support requests
- Support request insert into Supabase
- Notification email to `support@obsisupport.com`
- Deployment guide and schema

## Not included in v1
- Twilio SMS alerts
- emergency keyword detection
- escalation trees
- live dispatch / console UI

## 1) Create the Supabase project
1. Create a new Supabase project.
2. Open the SQL editor.
3. Run the SQL from `supabase/schema.sql`.
4. Copy the project URL, anon key, and service role key.

## 2) Set up Resend
1. Create a Resend account.
2. Verify your sending domain.
3. Create an API key.
4. Choose a sender identity, for example:
   - `NRTS Support <support@nrtssupport.com>`

## 3) Configure environment variables
Copy `.env.example` to `.env.local` for local testing, or add the same variables in Vercel.

Required:
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`
- `RESEND_FROM`
- `SUPPORT_NOTIFICATION_EMAIL`

Optional:
- `OPTIONAL_INTERNAL_CC`

## 4) Local development
```bash
npm install
npm run dev
```
Then open:
```bash
http://localhost:3000
```

## 5) Deploy to Vercel
1. Push this package to a Git repository.
2. Import the repository into Vercel.
3. Add all environment variables in the Vercel project settings.
4. Deploy.
5. Point `nrtssupport.com` to the Vercel project.

## 6) Test checklist
- Home page loads
- Services / About / Contact pages load
- Request Support form submits successfully
- New row appears in `support_requests`
- Notification email arrives at `support@obsisupport.com`
- Reply-to on the email is the requester email

## Notes
- The API route uses the Supabase service role key server-side only.
- Do not expose `SUPABASE_SERVICE_ROLE_KEY` in client code.
- v1 intentionally keeps support intake simple and deployable.
- Twilio SMS and emergency detection belong in NRTS STACK v2.
