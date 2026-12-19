# XpnsTrack — Personal Expense Tracker

A clean, mobile-first personal expense tracker web app built with React, TypeScript and Vite. Track your daily spending in rupees (₹), see where your money goes with charts, and keep everything private — your data never leaves your browser.

## Features

- **Home summary** — This Month, Today and Last 7 Days spending totals at a glance
- **Add expenses fast** — amount, category, date, description and note, with a big focused amount field
- **Dashboard with charts** — monthly total, expense count, today's spending, top category, a category breakdown pie chart and a daily spending bar chart (Recharts), with month navigation
- **Transactions list** — search by description/note, filter by category, delete entries
- **Custom categories** — 8 built-in categories (Food, Rent, Transport, Shopping, Bills, Health, Entertainment, Other) with emoji icons; add your own or delete ones you don't need (expenses in a deleted category move to "Other")
- **Password lock** — set a password to open the app, change it anytime from Settings; each password keeps its own separate expense data on the same device
- **Private by design** — all expenses and categories are stored in your browser's `localStorage`. There is no server and no account, so your financial data stays on your device
- **Mobile-first UI** — bottom navigation (Home / Dashboard / Settings), dark glassy cards, smooth animations with Motion, Lucide icons

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 + TypeScript |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 4 |
| Charts | Recharts |
| Animation | Motion |
| Icons | Lucide React |
| Dates | date-fns |
| Storage | Browser `localStorage` (no backend) |

## Getting Started

**Prerequisites:** Node.js 18+ and npm.

```bash
# 1. Clone the repository
git clone https://github.com/skhamdanx7/xpns-tracker.git
cd xpns-tracker

# 2. Install dependencies
npm install

# 3. Start the dev server (http://localhost:3000)
npm run dev
```

On first launch, set a password — that creates your local profile. After that, use the same password to log in and see your expenses.

### Other scripts

```bash
npm run build    # production build into dist/
npm run preview  # preview the production build
npm run lint     # TypeScript type check (tsc --noEmit)
```

> Note: `.env.example` mentions a `GEMINI_API_KEY` from the original AI Studio template. The current app code does not call any AI API, so no API key is needed to run XpnsTrack.

## Screenshots

<!-- Add screenshots here, e.g. docs/home.png, docs/dashboard.png, docs/add-expense.png -->

_Screenshots coming soon — Home summary, Dashboard charts and Add Expense screens._

## Project Structure

```
src/
  App.tsx                  # app shell, view switching, auth gate
  components/
    HomeView.tsx           # month / today / last-7-days summary
    Dashboard.tsx          # stats + pie & bar charts
    AddExpensePage.tsx     # add expense form
    ExpenseList.tsx        # searchable, filterable transactions
    CategoryManager.tsx    # add/delete categories
    SettingsView.tsx       # change password, manage categories, logout
    Login.tsx              # password login / first-time setup
    BottomNav.tsx          # mobile bottom navigation
  utils/
    storage.ts             # expenses & categories in localStorage
    auth.ts                # local password profiles
```

## Roadmap

- [ ] Edit existing expenses
- [ ] Monthly budget with overspend warning
- [ ] Export expenses to CSV
- [ ] Recurring expenses
- [ ] Optional cloud sync / backup
- [ ] Screenshots and live demo link

## Contributing

Contributions are welcome!

1. Fork this repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Make your changes and run `npm run lint` to type-check
4. Commit with a clear message and open a pull request

Bug reports and feature ideas are welcome via GitHub Issues.

## License

This project is open source under the [MIT License](LICENSE).
