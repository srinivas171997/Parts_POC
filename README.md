# PartsFlow – Inventory & Order Management

A responsive inventory and order management dashboard built with **React 18**, Vite, Redux Toolkit and Material UI. This is a frontend portfolio project with seeded demo data and browser LocalStorage persistence.

## Features

- Dashboard with KPI cards, monthly sales chart and category distribution
- Product CRUD (create, edit, delete)
- Product search by name, SKU or ID; category filter and client-side pagination
- Stock indicators and add-to-cart actions
- Cart quantity controls, remove item and demo checkout
- Order history and status updates
- Redux Toolkit slices for products, orders and cart
- LocalStorage persistence for product and order changes
- Responsive desktop and mobile layouts

## Tech stack

- React 18.3
- Vite 5
- JavaScript (ES2022+)
- Redux Toolkit + React Redux
- React Router DOM 6
- Material UI 6 + Emotion
- Recharts

## Getting started

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

Create a production build:

```bash
npm run build
npm run preview
```

## Demo notes

- The app starts with sample inventory and orders from `src/utils/seed.js`.
- Product and order changes persist in LocalStorage. Clear the browser's LocalStorage for a fresh demo.
- Checkout creates a local demo order; it does not call a payment provider or backend API.
- Sales chart values are illustrative sample data.

## Suggested GitHub repository description

`A responsive React 18 inventory and order management dashboard featuring Redux Toolkit state management, product CRUD, search, filtering, pagination, cart workflows, analytics and LocalStorage persistence.`

## Suggested next improvements

1. Replace LocalStorage with a REST API and add loading/error states.
2. Add authentication and role-based access control.
3. Add unit and component tests with Vitest and React Testing Library.
4. Add server-side pagination and API-driven filtering.
5. Add CI with GitHub Actions and deploy to Vercel or Netlify.

## License

MIT – see `LICENSE`.
