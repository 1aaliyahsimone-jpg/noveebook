# NoveeBook

AI-powered publishing studio that helps creators build professional Amazon KDP books in dramatically less time.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Turso (SQLite) via `team-db` CLI
- **Auth**: NextAuth v5 beta (Credentials provider + JWT)
- **Payments**: Stripe (checkout, billing portal, webhooks)
- **State**: Zustand
- **UI**: Custom component library (Button, Input, Card, Modal, etc.)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the required values:

| Variable | Description |
|---|---|
| `AUTH_SECRET` | NextAuth encryption secret (generate via `openssl rand -base64 32`) |
| `AUTH_URL` | Your app URL (e.g., `http://localhost:3000`) |
| `STRIPE_SECRET_KEY` | Stripe secret key (from Stripe Dashboard) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (from Stripe Dashboard) |
| `STRIPE_PRO_PRICE_ID` | Stripe Price ID for the Pro plan |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `NEXT_PUBLIC_APP_URL` | Public app URL (same as AUTH_URL) |

**Note:** The app will build and run with placeholder values, but auth and payments will not work until real values are configured.

## Project Structure

```
src/
├── app/
│   ├── (auth)/           # Auth pages (login, signup, etc.)
│   ├── api/
│   │   ├── auth/         # Auth API (NextAuth + signup)
│   │   ├── projects/     # Project CRUD
│   │   ├── user/         # User profile
│   │   ├── billing/      # Stripe checkout/portal
│   │   └── webhooks/     # Stripe webhooks
│   ├── dashboard/        # Dashboard (TBD)
│   ├── projects/         # Project workspace (TBD)
│   └── settings/         # User settings (TBD)
├── components/ui/        # UI component library
├── lib/
│   ├── auth.ts           # NextAuth configuration
│   ├── db.ts             # Database wrapper (team-db CLI)
│   ├── kdp.ts            # KDP calculation module
│   ├── stripe.ts         # Stripe integration
│   └── utils.ts          # Utility functions
├── store/                # Zustand stores
├── types/                # TypeScript definitions
└── middleware.ts         # Route protection
```

## Database

Tables are managed via the `team-db` CLI:

- `users` — User accounts with plan tiers
- `projects` — Book projects with status tracking
- `books` — Book metadata and content
- `characters` — Character profiles
- `generations` — AI generation history
- `exports` — Export records

## Building

```bash
npm run build    # Production build
npm run start    # Start production server
```