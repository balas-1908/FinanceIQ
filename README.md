# FinanceIQ — Finance Dashboard

A premium, interactive personal finance dashboard built with **React + Vite**. Track income, expenses, and spending patterns through beautiful charts and a clean interface.

---

## Features

| Feature | Description |
|---|---|
| 📊 Dashboard | Summary KPI cards + Area chart (balance trend) + Donut chart (spending breakdown) |
| 💳 Transactions | Full list with search, filter by type/category/date, sort by date/amount, CRUD |
| 🔍 Insights | Highest spending category, avg daily spend, savings goal progress, category breakdown |
| 👤 Role-Based UI | Admin (full CRUD) vs Viewer (read-only) — switch via header dropdown |
| 🌙 Dark Mode | Toggle in header, persists via localStorage |
| 💾 Persistence | All data and preferences saved to localStorage |
| 📤 Export | Download transactions as CSV or JSON |
| 📱 Responsive | Works on mobile (375px), tablet, and desktop |

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Tech Stack

- **React 18** + **Vite** — fast development experience
- **Recharts** — charts (AreaChart, PieChart, BarChart)
- **Lucide React** — icon library
- **Context API + useReducer** — state management
- **Vanilla CSS** with CSS Variables — full design system, dark mode

---

## Project Structure

```
src/
├── context/          # AppContext (state), ThemeContext (dark mode)
├── data/             # mockData.js (73 transactions, 6 months)
├── components/
│   ├── layout/       # Sidebar, Header
│   ├── dashboard/    # SummaryCards, Charts (Area/Donut/Bar)
│   ├── transactions/ # TransactionList, TransactionModal
│   └── insights/     # InsightsPanel
├── pages/            # DashboardPage, TransactionsPage, InsightsPage
└── App.jsx
```

---

## Role-Based UI

| Feature | Admin | Viewer |
|---|---|---|
| View data | ✅ | ✅ |
| Add transaction | ✅ | ❌ |
| Edit transaction | ✅ | ❌ |
| Delete transaction | ✅ | ❌ |

Switch roles using the **Role** dropdown in the header.

---

## State Management

- `AppContext` with `useReducer` manages: transactions, filters, active tab, role
- `ThemeContext` manages dark/light mode toggle
- All state persists to `localStorage` automatically
- Derived values (filtered transactions, summary stats, monthly trend) are `useMemo`-computed

---

## Mock Data

73 transactions across 6 months (November 2025 — April 2026) covering categories: Housing, Food, Transport, Entertainment, Health, Shopping, Utilities, Investment, Salary, Freelance.
