# Warehouse Picking Queue

A React-based warehouse order management system for tracking and managing picking orders with real-time status updates.

## Project Setup

```bash
# Clone the repository
git clone https://github.com/ravindravdm/WarehousePickingOrders.git

# Navigate to project directory
cd WarehousePickingOrders

# Install dependencies
npm install

# Start development server
npm run dev
```

After running the dev server, you will see a URL (for example: `http://localhost:5173`).

Open this URL in your browser. You will see a welcome message with a button. Click on the button to navigate to `http://localhost:5173/picking-orders`, or you can directly open `http://localhost:5173/picking-orders`.

## Folder Structure

```plaintext
src/
├── components/
│   ├── atoms/
│   │   └── Select/
│   │       ├── Select.tsx
│   │       ├── Select.css
│   ├── molecules/
│   │   └── SummaryCard/
│   │       ├── SummaryCard.tsx
│   │       └── SummaryCard.css
│   └── layout/
│       └── MainLayout/
│           ├── MainLayout.tsx
│           └── MainLayout.css
├── features/
│   └── orders/
│       ├── components/
│       │   ├── FiltersPanel/
│       │   │   ├── FiltersPanel.tsx
│       │   │   ├── FiltersPanel.css
│       │   │   └── FiltersPanel.test.tsx
│       │   ├── OrderRow/
│       │   │   ├── OrderRow.tsx
│       │   │   ├── OrderRow.css
│       │   │   └── OrderRow.test.tsx
│       │   ├── OrdersTable/
│       │   │   ├── OrdersTable.tsx
│       │   │   ├── OrdersTable.css
│       │   │   └── OrdersTable.test.tsx
│       │   └── SummaryPanel/
│       │       ├── SummaryPanel.tsx
│       │       └── SummaryPanel.css
│       ├── hooks/
│       │   ├── useOrders.tsx
│       │   └── useOrders.test.tsx
│       ├── types/
│       │   └── order.ts
│       └── index.ts
|       └── constants
|           └── constants.ts
├── pages/
│   ├── OrdersPage/
│   │   ├── OrdersPage.tsx
│   │   └── OrdersPage.css
│   └── WelcomePage.tsx
├── routes/
│   └── AppRoutes.tsx
├── data/
│   └── orders.mock.ts
├── App.tsx
├── App.css
├── main.tsx
└── index.css
```

## Testing

This project uses **Jest** and **React Testing Library** for testing.

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run tests in verbose mode
npm run test:verbose
```

## Architecture

- **Atomic Design Pattern**: Components organized into atoms, molecules, and organisms
- **Feature-based Structure**: Orders feature with its own components, hooks, and types
- **TypeScript**: Fully typed for better developer experience
- **CSS Modules**: Scoped styling for each component
- **React Router**: Client-side routing for navigation
- **Custom Hooks**: Reusable business logic with `useOrders` hook

## Technologies Used

- React 19
- TypeScript
- Vite
- React Router
- Jest
- React Testing Library
