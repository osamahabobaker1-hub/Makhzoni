# Makhzoni — Inventory & Sales Management System

Makhzoni is a web-based inventory and sales management application designed to help small businesses manage products, track stock, and process sales through a simple dashboard.

**Live Demo:** [View Makhzoni](https://y-eight-plum-31.vercel.app/)

## Overview

Makhzoni provides a centralized interface for managing essential store operations, including inventory tracking, point-of-sale transactions, and sales monitoring.

The project was built with a focus on practical business workflows, a responsive interface, and integration with Supabase.

## Features

- **Dashboard Overview**
  - Inventory and sales summaries.
  - Profit and stock value calculations.
  - Low-stock and out-of-stock indicators.
  - Recent sales overview.

- **Product Management**
  - Add, edit, and delete products.
  - Track prices, costs, and available quantities.
  - Search and sort product records.

- **Point of Sale (POS)**
  - Shopping cart functionality.
  - Stock availability checks.
  - Sales processing and invoice display.
  - Automatic inventory quantity updates.

- **Supabase Authentication & Data**
  - User registration and login.
  - Supabase database integration.
  - User-scoped data queries in the dashboard.

- **Audit Log**
  - Display recorded system activities.

- **Data Export**
  - Export inventory data to Excel.
  - Print reports using the browser's print functionality.

- **User Interface**
  - Arabic RTL interface.
  - Dark and light themes.
  - Responsive dashboard layout.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| React 19 | User interface |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling |
| Supabase | Authentication and database |
| Recharts | Data visualization |
| XLSX | Excel export |

## Screenshots

The landing page includes a rotating preview gallery. Project screenshots are available in the `public/` directory.

## Getting Started

### Prerequisites

- Node.js
- npm
- A Supabase project

### Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd product-dashboard
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Replace the placeholder values with your own Supabase project credentials.

Never commit `.env.local` or expose private service-role keys.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
```

The project has successfully passed a production build and TypeScript checks in its current development state.

## Current Development Status

Makhzoni is an ongoing project. Some areas, including customer management and supplier data persistence, still need further development.

The application is being improved incrementally, with a focus on reliability, data handling, and completing business workflows.

## Author

**Osamah Omar**

[Portfolio](https://my-portfolio-brown-ten-63.vercel.app/index.html) · [GitHub](https://github.com/osamahabobaker1-hub)