# Project Plan: Expense Tracker

## 1. Initial idea

### 1.1 The problem

At the end of every month, I have the same problem: I often have little money left and I don't know where it went.

### 1.2 The solution

The solution to this problem is a web app where the user can record every expense and income, choose a category and see a summary of the month containing money balance, monthly income and expenses sorted by category.

### 1.3 The users

This expense tracker app is meant for students or anyone who wants to see exactly where their money goes.

### 1.4 What the app does not do

The app does not connect to any bank account and it does not offer financial advice and it only uses the data entered by the user. This is to keep the confidentiality of the user data.

### 1.5 Project goals

Within a few seconds of opening the app, a user should be able to add a new expense and see how their spending is distributed across categories for the current month. I will show this distribution with Material UI progress bars and summary cards instead of a chart library, because they are enough for this project and keep it simpler.

### 1.6 Why I chose this idea

I chose this idea because it solves a problem I have personally, so I know what a useful version of it should look like.

### 1.7 What I want to learn

Through this project, I want to practice form validation for numbers, working with arrays, calculating totals, building tables, and saving data in localStorage.

## 2. Scope

### 2.1 Must-have features

- The user can add, edit or delete a transaction.
- The amount field is validated: it is required, must be greater than 0 and can have at most 2 decimal places.
- The other form fields are also required (date, category, type).
- The user can se all transactions in a table with date, description, category, type, and amount.
- The user can filter transactions in by month, category, type and search text.
- The app calculates the balance, total income, total spending, and category totals from the list of transactions.
- The app shows a monthly summary with summary cards for each spending category.
- The user can open a detail view for a single transaction.
- All transactions are saved in localStorage and are still there after refreshing the page.
- The layout works on both mobile and desktop.

### 2.2 Optional

- Light and dark theme switch.
- Export filtered transactions to a CSV file.
- Monthly budget per category.
- Sorting the table by date or amount.

### 2.3 Deliberately left out

- Bank or card integration.
- Financial advice or predictions.
- User accounts, login, and passwords.
- Backend server or database.
- Recurring transactions.
- Multiple currencies (all amounts are in lei).

## 3. User journey

### 3.1 First use

1. The user opens the app and sees an empty Dashboard with a message and an "Add transaction" button.
2. The button opens a dialog on top of the current page.
3. The user fills in the type (expense or income), the amount, the category, the date, and an optional description.
4. If something is invalid, an error message appears under the field and the transaction is not saved.
5. After saving, the dialog closes, a Snackbar says "Transaction saved", and the table, summary cards, and progress bars update.

### 3.2 Normal use

1. The user adds expenses and incomes during the month.
2. On the Dashboard, the user sees the balance, total income, total spending, and a progress bar for each spending category.
3. The user picks another month from a dropdown to see how that month looked.

### 3.3 Finding and fixing a transaction

1. On the Transactions page, the user filters by month, category, type, or search text.
2. The user opens a transaction to see its details.
3. The user edits it (same dialog, fields already filled in) or deletes it.
4. Before deleting, a confirmation dialog appears. After deleting, a Snackbar confirms it.
5. All totals update immediately.

### 3.4 Invalid or missing data

1. If the user opens `/transactions/xyz` and the id does not exist, a "Transaction not found" message with a "Back to transactions" button is shown.

## 4. Application structure

### 4.1 Routes

- `/` : Dashboard (month dropdown, summary cards, category progress bars).
- `/transactions` : filters, table, and the add/edit dialog.
- `/transactions/:id` : detail view for one transaction, with edit and delete buttons.
- `*` : "Page not found".

There is no separate History page, because the Transactions page already lists every entry.

### 4.2 Reusable components

- `NavBar` (menu on the left on desktop, hamburger menu on small screens), `SummaryCard`, `CategoryProgress`, `TransactionTable`, `TransactionForm` (used for both add and edit), `FilterBar`, `ConfirmDialog`, `EmptyState`.

### 4.3 Shared and local state

- Shared: the list of transactions, because Dashboard, Transactions, and Detail all need it. It is saved in localStorage.
- Local to a page: the selected month (Dashboard), the filters (Transactions), and whether the dialog is open.
- Totals, category totals, and filtered lists are not stored. They are calculated from the list, because they depend on what the user enters. This gives one source of truth and nothing can get out of sync.

### 4.4 Feedback to the user

- Validation errors: text under the field.
- Confirmations (saved, deleted): Snackbar.

## 5. Data model

### 5.1 Transaction

| Field         | Type                      | Why it exists                                                                 |
| ------------- | ------------------------- | ----------------------------------------------------------------------------- |
| `id`          | string                    | identifies which transaction is edited, deleted, or opened in the detail view |
| `type`        | `"income"` or `"expense"` | needed for balance and totals                                                 |
| `amount`      | number                    | the value in lei                                                              |
| `category`    | string                    | used for filtering and category totals                                        |
| `date`        | string `YYYY-MM-DD`       | used to group by month                                                        |
| `description` | string                    | optional note                                                                 |

Example:
`{ "id": "a1", "type": "expense", "amount": 49.99, "category": "Subscriptions", "date": "2026-12-02", "description": "Music app" }`

### 5.2 Fixed categories

- Expenses: Food, Bills, Subscriptions, Transport, Health, Shopping, Entertainment, Other.
- Income: Salary, Gifts, Other income.

### 5.3 Validation rules

- Amount: required, greater than 0, at most 2 decimals. A comma is accepted and converted to a dot before validation (for example "12,50" becomes 12.50). This conversion is done in a validation function in `src/utils/`, not in the component. Thousands separators ("1.234,50") are not accepted and show an error. The input uses `inputMode="decimal"` so mobile phones show a numeric keyboard.
- Type and category: required, and the category must belong to the chosen type.
- Date: required, valid, and not in the future.
- Description: optional, with a maximum length of 60 characters.

## 6. Data source

- All data is stored in the browser with localStorage, under one key called `transactions`. There is no API and no backend.
- The app starts with an empty list (no seed data).
- No loading screen is needed, because localStorage is read instantly when the app starts.
- Empty state (no transactions at all): a message and an "Add transaction" button.
- Empty state (filters return nothing): a message saying "Nothing found".
- Error state: if the saved data is corrupted or is not valid JSON, the app starts with an empty list and shows a warning instead of crashing.

## 7. Interface plan

- Colors: green as the main color with dark elements. Income shown in green, expenses in red.
- Dashboard layout: an overview of the current month, the month dropdown on the left and "Add transaction" button on the right; summary cards (balance, income, spending); a progress bar for each spending category.
  Transactions layout: filter bar (month, category, type, search), then the table.
- Mobile: summary cards are stacked, the table scrolls horizontally, and the navigation becomes a hamburger menu.
- Planned Material UI components: `AppBar` and `Drawer` (navigation, hamburger menu), `Card` (summaries), `LinearProgress` (categories), `Table` (transactions), `TextField` and `Select` (form and filters), `Dialog` (add/edit and delete confirmation), `Snackbar` (confirmations), `Button`, `IconButton`.
- Amounts are formatted in lei with `Intl.NumberFormat("ro-RO", { style: "currency", currency: "RON" })`.

## 8. Accessibility plan

- Every form field has a visible label.
- Validation errors are written as text under the field, not shown only with a red color. Alert pop-ups are not used for errors.
- Keyboard: the whole app, including the form, filters, table actions and dialogs, can be used with Tab, Enter and Escape. When a dialog opens, focus moves to its first field. When it closes, focus returns to the button that opened it.
- Each progress bar has text next to it with the category name and the percentage.
- Income and expense are also shown with a sign (+ or −) and text, not only with color.
- Each page has one `h1`, and icon buttons have an `aria-label`.
- Text colors keep enough contrast against their background.

## 9. Testing plan

Manual testing, repeated before submission:

- Main journeys: add a transaction, edit it, delete it, refresh the page and check it is still there, and navigate between all pages.
- Invalid amounts: empty, 0, negative, letters. Also 3 decimals, a very large number, and a number with a comma ("12,50").
- Filters: each one alone and combined, and a search with no result.
- Totals: calculate the balance, income, spending and category totals by hand on at least 10 transactions and compare them with the app.
- Edge cases: empty app, a month with no transactions, a wrong id in the URL, corrupted localStorage.
- Desktop and mobile widths, and no console errors.
- Fresh clone: `npm install`, `npm run dev` and `npm run build`.

## 10. Task breakdown

Order of building: setup, `useLocalStorage`, form, table, filters, Dashboard layout.

- Thursday: finish `plan.md` and the sketches, then commit.
- Friday: Vite + React + Material UI + router setup, folder structure, `useLocalStorage`, form with validation, table, edit and delete.
- Saturday: filters, derived totals, Dashboard with progress bars, detail page, empty and error states.
- Sunday : responsive layout, accessibility check, cleanup, README, screenshots, final check on a fresh clone.
- Optional, only if time remains: theme switch, table sorting, CSV export.

## 11. Changes during development

- **Maximum amount limit**: Added an upper bound (`1,000,000,000`) in `parseAmount` (`src/utils/validation.js`) so extremely large numbers are rejected with a clear error message instead of causing formatting issues.
- **Snackbar behavior**: Configured the confirmation `Snackbar` to ignore `"clickaway"` close events so users do not accidentally dismiss `"Transaction saved"` / `"Transaction deleted"` notifications immediately after clicking.
- **Dialog state and focus return**: Split `TransactionForm` into an outer `Dialog` and an inner `TransactionFormContent` keyed by transaction id so the dialog remains mounted across open/close transitions (preserving MUI's focus return and close animation) while resetting form state cleanly on every open.
- **Color contrast and responsive adjustments**: Darkened `palette.error.main` to `#C62828` to meet WCAG AA text contrast on white backgrounds, added flex wrapping to page headers and `FilterBar` for tablet/medium widths, and set `minWidth: 0` on the main container so the transactions table scrolls horizontally on mobile without overflowing the viewport.
- **Template cleanup**: Removed the default Vite stylesheet (`src/index.css`) and unused `public/icons.svg`, relying on MUI `CssBaseline` and `src/theme/theme.js` for consistent styling.
## 12. Completion evidence

### Screenshots

#### Desktop

![Dashboard desktop view](screenshots/dashboard-desktop.png)
![Transactions desktop view](screenshots/transactions-desktop.png)

#### Mobile

![Dashboard mobile view](screenshots/dashboard-mobile.png)
![Transactions mobile view](screenshots/transactions-mobile.png)

### Plan vs. final result

| Planned area | Status | Notes |
| --- | --- | --- |
| CRUD (add, edit, delete) + confirmation & Snackbar | Completed | Available from `/transactions` and `/transactions/:id`, plus quick add from Dashboard. |
| Form validation (amount, comma decimal, date, category, description) | Completed | Implemented in `src/utils/validation.js` with inline helper text and `inputMode="decimal"`. |
| Filters (month, type, category, search) & empty states | Completed | Works individually and combined, with dedicated empty and `"Nothing found."` states. |
| Derived totals & Dashboard progress bars | Completed | Balance, income, spending, and category percentages calculated dynamically in `src/utils/calculations.js` and formatted in RON (`ro-RO`). |
| Routes (`/`, `/transactions`, `/transactions/:id`, `*`) | Completed | Includes `"Transaction not found"` and `"Page not found"` screens with navigation buttons. |
| `localStorage` persistence & corruption handling | Completed | Persists under `"transactions"` and displays a warning banner if JSON is invalid or not an array. |
| Responsive layout & accessibility | Completed | Permanent drawer on desktop, hamburger drawer on mobile, stacked summary cards, horizontal table scroll, WCAG-compliant contrast, keyboard & focus handling. |
| Optional features (Section 2.2: theme switch, CSV export, budgets, table sorting) | Not implemented | Left out as optional scope for future iterations. |
