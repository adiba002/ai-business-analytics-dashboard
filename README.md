# Pulseboard — AI-Powered Business Analytics Dashboard

A responsive SaaS-style dashboard built with Next.js, React, TypeScript, Tailwind CSS and Recharts. It includes sample business metrics, revenue charts, customer search/filtering, report views and a server-side Gemini AI assistant route.

## Important: demo scope

This is a frontend assessment starter using **illustrative sample data**. It is not connected to a real business database. Authentication, persistent customer CRUD, production authorization, database storage, CI/CD and automated test suites are not implemented yet. Do not present sample figures as real business results.

## Requirements

- Node.js 20.9 or newer (LTS recommended)
- npm
- VS Code or another code editor

## Run locally

1. Extract the ZIP.
2. Open the `ai-business-analytics-dashboard` folder in VS Code.
3. Open Terminal → New Terminal.
4. Install packages:

   ```bash
   npm install
   ```

5. Start the local development server:

   ```bash
   npm run dev
   ```

6. Open <http://localhost:3000> in your browser.

You can explore the dashboard, analytics, customers, reports and settings without an AI key. The AI Assistant page will show a helpful setup message until the key is configured.

## Configure Gemini AI (optional)

1. Create an API key in Google AI Studio: <https://aistudio.google.com/app/apikey>.
2. In the project root, copy `.env.example` and name the copy `.env.local`.
3. Add your key:

   ```env
   GEMINI_API_KEY=your_secret_key_here
   ```

4. Stop and restart the development server (`Ctrl + C`, then `npm run dev`).
5. Open **AI Assistant** and ask a question.

The key is read only in `app/api/ai/route.ts` on the server. It is not prefixed with `NEXT_PUBLIC_` and must never be placed in browser code or committed to GitHub. The API provider may have quotas, terms and charges; check your account's current pricing and limits before enabling paid billing.

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push the project to a GitHub repository.
2. Import that repository into Vercel.
3. Add `GEMINI_API_KEY` in Vercel → Project → Settings → Environment Variables (only if enabling AI).
4. Deploy and test the public URL.

Never commit `.env.local`. The included `.gitignore` excludes local environment files.

## Project structure

```text
app/
  api/ai/route.ts       # Server-side Gemini API request
  analytics/page.tsx    # Analytics charts and breakdown
  assistant/page.tsx    # AI chat interface
  customers/page.tsx    # Search and status filtering
  reports/page.tsx      # Report catalogue
  settings/page.tsx     # Demo configuration notes
  globals.css           # Responsive styles
  layout.tsx             # Root layout and metadata
  page.tsx               # Dashboard overview
components/
  app-shell.tsx
  charts.tsx
  header.tsx
  sidebar.tsx
lib/
  data.ts                # Illustrative sample data
```

## Assessment completion checklist

- [x] React / Next.js application and TypeScript
- [x] Reusable navigation and chart components
- [x] Responsive dashboard layout
- [x] Interactive charts
- [x] Customer search and status filter
- [x] AI chat interface and server-side API route
- [x] Loading and error feedback for AI requests
- [x] Environment variable example and Git ignore
- [ ] Real authentication and protected routes
- [ ] Backend authorization and persistent database
- [ ] Unit/component tests and Playwright end-to-end tests
- [ ] CI/CD workflow
- [ ] Figma or equivalent design documentation
- [ ] Final live deployment and evidence screenshots

Complete and verify the remaining checklist items before claiming the application is production-ready.
