# VON — Storefront

Bangladesh-first storefront built with Next.js App Router, TypeScript, Tailwind CSS, and Supabase. The catalog starts empty. Only publish actual product, price, and inventory data in `/admin/products`.

## Local setup

1. Install Node.js 20.9 or newer and pnpm.
2. Copy `.env.example` to `.env.local` and fill in the Supabase project URL and publishable (anon) key. Never put a service-role key in this app.
3. Install and run:

   ```sh
   pnpm install
   pnpm dev
   ```

   Open `http://localhost:3000`.

The database migration is in `supabase/migrations/`. It creates catalog and order tables, role-bound admin procedures, RLS policies, COD checkout, order tracking, a private checkout-attempt table, and the public product-image bucket. The shipping fee is intentionally unset and checkout stays paused until an administrator enters the real fee.

When Supabase has no published products, the storefront shows four generated studio sample concepts (tote, zip pouch, sling, and market tote). Their prices and stock are examples, are not added to Supabase, and cannot be ordered. Replace them with real catalog data before launch.

## First administrator

There is no public admin signup. Create an Auth user from the Supabase Dashboard, then grant that user the initial VON administrator role using the SQL editor, replacing the placeholder UUID with the Auth user’s ID:

```sql
insert into public.admin_profiles (user_id, role)
values ('YOUR_AUTH_USER_UUID', 'admin');
```

Then sign in at `/admin/login`. Do not add a user-controlled signup or role assignment path.

## Before accepting orders

- Add real products, variants, prices, and stock through the admin area.
- Add actual shipping coverage and fee, then enable checkout.
- Complete and review the shipping, return, privacy, and contact information. Current pages deliberately state which VON terms and contact channels have not yet been supplied.
- Configure Supabase Auth email delivery and the production site URL/redirect URLs.
- Set the same Supabase public URL and publishable key in the Vercel project.
- Review RLS and Supabase security/advisor checks after every migration.

No payment card data is collected. Checkout is cash on delivery only. Order totals and stock are recalculated and committed by the database. Tracking requires both the order reference and a random private key; the database stores only a hash of that key.

## Checks

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm test:e2e
pnpm build
```

For the browser checks, install Playwright’s Chromium once with `pnpm exec playwright install chromium`. Set `PLAYWRIGHT_CHANNEL=msedge` only when you specifically want to use an installed Microsoft Edge browser.

## Registry and MCP configuration

The original local shadcn registry starter remains available at `http://localhost:4173/r/registry.json` using `node scripts/serve-registry.mjs`. Project MCP entries live in `.codex/config.toml`; restart Codex with this trusted workspace open to load them.
