# EyeOn (Darb) Web Dashboard

Web dashboard for monitoring and reviewing road incident reports coming from smart cameras and citizens.

Live demo: https://eyeon-web.vercel.app

## About the Project

### The problem

Smart cameras and citizens send many road incident reports (accidents, road hazards, and similar events). Some of them are wrong or fake, and reviewing them by hand is slow and easy to get wrong.

### The solution

EyeOn gives the operator one place to receive reports, look at the photo, video, and location, and decide if each report is real or not. Decided reports are saved in an archive, so nothing is lost.

## Tech Stack

| Technology | Version | Used for |
| --- | --- | --- |
| React | 19.3 | User interface |
| TypeScript | 6.0 | Typed code |
| Vite | 8.3 | Dev server and build |
| Tailwind CSS | 4.3 | Styling (with `@tailwindcss/vite`) |
| React Router | 7.18 (`react-router-dom`) | Page navigation |
| vite-plugin-svgr | 5.2 | Use SVG files as React components |
| ESLint | 10.14 | Code quality checks |
| pnpm | latest | Package manager |



## Requirements

- [Node.js](https://nodejs.org) 22 or newer (LTS)
- pnpm: `npm install -g pnpm`
- Git

React and all other dependencies are installed automatically by `pnpm install`.

React and all other dependencies are installed automatically by `pnpm install`.

## Installation and Running

1. Clone the project:
   ```bash
   git clone https://github.com/EyeOn-Graduation-Project/eyeon-web.git
   ```
2. Go to the project folder:
   ```bash
   cd eyeon-web
   ```
3. Install dependencies:
   ```bash
   pnpm install
   ```
4. Start the development server:
   ```bash
   pnpm dev
   ```
5. Open http://localhost:5173 in your browser.

Other commands:

```bash
pnpm build     # production build
pnpm lint      # check code with ESLint
pnpm preview   # preview the production build
```

## How to Use

1. **Login**: sign in as an operator. All other pages need a signed-in user.
2. **Overview**: see the daily summary and the latest reports waiting for a decision.
3. **Incoming Reports**: browse new reports, and use search and filters to find a report.
4. **Report Details**: click the eye button on a report to see its photo, video, and location. Opening a report changes its status to `Under review`.
5. **Decide**: press **Confirm** if the report is real, or **Invalid** if it is not. The report then moves to the Archive.
6. **Archive**: review all reports that were already decided, with search and filters.

## Main Features

- Protected pages with operator login
- Overview with a daily summary and latest reports
- Incoming reports list with search, filters, and paging
- Report details with photo, video preview, and location
- Confirm or invalid decision with clear feedback to the operator
- Archive of decided reports
- Arabic interface with right-to-left (RTL) layout
- Designed for large desktop screens (operations room use)

## Report Status Flow

`New` → `Under review` (when an operator opens the report) → `Confirmed` or `Invalid`

## Project Structure

```
src/
  pages/        one file per page
  hooks/        page logic (filters, paging, details)
  components/   UI pieces that receive props only
  data/         mock data (temporary)
  services/     token storage and, later, backend calls
  config/       table columns and layout settings
  assets/       images and icons
```

## Current Status

All pages are built and run on mock data. Connecting to the backend API is the next step.

## Planned Work

- Backend integration (login, reports, decisions, overview statistics)
- Real-time arrival of new reports
- 404 page and error boundary