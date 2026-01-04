# Expense Tracker

A modern, professional expense tracking web application built with Next.js 14, TypeScript, and Tailwind CSS. Track your personal finances with an intuitive interface, powerful filtering, and insightful analytics.

## Features

### Core Functionality
- **Add Expenses**: Create expenses with date, amount, category, and description
- **Edit & Delete**: Modify or remove existing expenses
- **Smart Filters**: Filter by date range, category, and search queries
- **Data Persistence**: All data stored locally in your browser using localStorage
- **CSV Export**: Export your expenses to CSV format for external analysis

### Categories
- 🍔 Food
- 🚗 Transportation
- 🎮 Entertainment
- 🛍️ Shopping
- 📄 Bills
- 📦 Other

### Dashboard & Analytics
- **Summary Cards**: View total expenses, monthly spending, average expense, and top category
- **Category Breakdown**: Visual charts showing spending distribution by category
- **Recent Expenses**: Quick view of your latest transactions
- **Quick Insights**: See largest, smallest, and total transaction counts

### User Experience
- Clean, modern interface with professional design
- Fully responsive - works on desktop, tablet, and mobile
- Form validation for all inputs
- Intuitive navigation between dashboard and expense list
- Sort expenses by date, amount, or category
- Real-time filtering and search

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **Data Storage**: Browser localStorage

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd Coursera-Cert
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

### Build for Production

To create an optimized production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

## Usage Guide

### Adding an Expense

1. Click the "Add Expense" button in the header
2. Fill in the expense details:
   - **Date**: Select the date of the expense (cannot be in the future)
   - **Amount**: Enter the amount (must be greater than 0)
   - **Category**: Choose from 6 predefined categories
   - **Description**: Provide a brief description (3-200 characters)
3. Click "Add Expense" to save

### Viewing Your Dashboard

The dashboard provides an overview of your finances:

- **Summary Cards**: Key metrics at a glance
- **Category Chart**: Visual breakdown of spending by category
- **Recent Expenses**: Your latest 5 transactions
- **Quick Insights**: Statistical overview of your spending patterns

### Managing Expenses

**View All Expenses:**
- Click "All Expenses" in the navigation
- View all expenses with full details

**Edit an Expense:**
1. Click the edit icon (pencil) on any expense
2. Modify the details in the modal
3. Click "Update Expense" to save

**Delete an Expense:**
1. Click the delete icon (trash) on any expense
2. Confirm the deletion

### Filtering & Searching

Use the filter panel to narrow down your expenses:

- **Search**: Type keywords to search descriptions, categories, or amounts
- **Category**: Filter by specific category or view all
- **Date Range**: Set start and end dates to view expenses in a specific period
- **Sort**: Order by date, amount, or category (ascending/descending)

### Exporting Data

1. Navigate to "All Expenses"
2. Apply any filters you want (optional)
3. Click "Export CSV"
4. Your expenses will download as a CSV file

## Project Structure

```
Coursera-Cert/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main page (Dashboard)
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Modal.tsx
│   │   └── Loading.tsx
│   ├── CategoryChart.tsx
│   ├── ExpenseFilters.tsx
│   ├── ExpenseForm.tsx
│   ├── ExpenseItem.tsx
│   ├── ExpenseList.tsx
│   ├── Header.tsx
│   ├── RecentExpenses.tsx
│   └── SummaryCards.tsx
├── lib/                   # Library code
│   └── storage.ts         # localStorage utilities
├── types/                 # TypeScript type definitions
│   └── index.ts
├── utils/                 # Utility functions
│   └── expense-utils.ts   # Expense-related utilities
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Key Features Explained

### Form Validation

All expense inputs are validated:
- Date cannot be in the future
- Amount must be a positive number
- Amount cannot exceed $1,000,000
- Description must be 3-200 characters
- All fields are required

### Data Persistence

- Data is stored in browser localStorage
- No server or database required
- Data persists across browser sessions
- Data is specific to your browser and device

### Responsive Design

The application is fully responsive and optimized for:
- Desktop (1024px and above)
- Tablet (768px - 1023px)
- Mobile (below 768px)

### Accessibility

- Semantic HTML structure
- Keyboard navigation support
- Clear visual feedback
- ARIA labels where appropriate

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**Note**: localStorage must be enabled in your browser for the app to function properly.

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Features

The codebase is structured for easy extension:

1. **New Categories**: Update `CATEGORIES` in `types/index.ts`
2. **New Fields**: Add to `Expense` interface and update forms
3. **New Filters**: Extend `ExpenseFilters` interface and components
4. **New Analytics**: Add calculations to `calculateSummary` function

## Troubleshooting

**Data not saving:**
- Check if localStorage is enabled in your browser
- Check browser console for errors

**App not loading:**
- Clear browser cache
- Check if JavaScript is enabled
- Try a different browser

**Build errors:**
- Delete `node_modules` and `.next` folders
- Run `npm install` again
- Run `npm run build`

## Privacy & Security

- All data is stored locally in your browser
- No data is sent to any server
- No tracking or analytics
- Your financial data never leaves your device

## Future Enhancements

Potential features for future versions:
- Multiple currency support
- Budget tracking and alerts
- Recurring expenses
- Income tracking
- Monthly comparisons
- Advanced analytics and reports
- Data backup and restore
- Dark mode
- Multi-device sync (optional)

## License

This project is open source and available for personal and educational use.

## Support

For issues, questions, or suggestions, please create an issue in the project repository.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
