# Expense Tracker

A simple client-side web application for recording personal expenses and income, filtering transactions, and tracking monthly spending by category.

Built with React, Vite, Material UI, and React Router, storing all data locally in the browser via `localStorage` (no backend or external accounts required).

## Features

- **Monthly Dashboard (`/`)**: switch between months, view balance, total income, and total spending cards, and inspect spending distribution by category with progress bars.
- **Transactions List (`/transactions`)**: view all transactions in a responsive table and filter by month, type (expense/income), category, or search text.
- **Transaction Details (`/transactions/:id`)**: inspect a single transaction, edit it, or delete it with confirmation.
- **Add / Edit Form with Validation**: validates required fields, positive numbers with up to 2 decimal places (accepts both `.` and `,` as decimal separator, rejects thousands separators), non-future dates, and description length (max 60 characters).
- **Local Persistence & Error Recovery**: saves transactions under the `transactions` key in `localStorage` and recovers safely with a warning banner if stored data is corrupted.
- **Responsive & Accessible UI**: desktop permanent sidebar and mobile hamburger drawer, keyboard-accessible dialogs and forms, clear inline error messages, and high-contrast colors with `+`/`−` signs.

## Tech Stack

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- [Material UI (MUI)](https://mui.com/) + MUI Icons
- [React Router](https://reactrouter.com/) 7

## Getting Started

```bash
git clone https://github.com/andreiBirsanIoan/expense-tracker.git
cd expense-tracker
npm install
npm run dev
```

Open the local URL printed by Vite (by default `http://localhost:5173`).

### Available Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build in `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint across the project

## Project Plan & Screenshots

See [docs/plan.md](docs/plan.md) for the full project plan, data model, accessibility and testing checklists, development changes, and desktop/mobile screenshots.
