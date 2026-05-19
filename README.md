# Kitu Safi — Frontend

Premium electronics and beauty products ecommerce store for Nairobi, Kenya.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS — Palette A (Deep Violet + Gold)
- **State:** Zustand (auth + cart)
- **Data fetching:** TanStack React Query
- **HTTP client:** Axios with JWT auto-refresh
- **Notifications:** react-hot-toast

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, categories, deals, new arrivals |
| `/products` | Product listing with filters and search |
| `/products/[slug]` | Product detail with variants and gallery |
| `/categories` | All categories with subcategories |
| `/categories/[slug]` | Products filtered by category |
| `/search` | Full-text product search |
| `/login` | Phone + password login |
| `/register` | New account registration |
| `/checkout` | Shipping + coupon + order placement |
| `/orders` | Customer order history |
| `/orders/[id]` | Order detail + M-Pesa payment |
| `/profile` | Profile, addresses, password |

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

```env
# .env.local
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000

# .env.production
NEXT_PUBLIC_API_URL=https://api.kitusafi.co.ke
```

## Deployment

Hosted on **Vercel**. Every push to `main` deploys automatically.

Set `NEXT_PUBLIC_API_URL` in Vercel project settings → Environment Variables.

## Backend

Django REST Framework API hosted on Google Cloud.
Repo: `KimzInc/ecommerce_backend`
