# Wealthfolio Frontend

A React-based web application for portfolio tracking and management.

## Features

- **Portfolio Management**: Track investments across multiple accounts
- **Activity Tracking**: Record buy/sell transactions and dividends
- **Holdings Overview**: View current positions and performance
- **Performance Analytics**: Track gains/losses over time
- **Goal Setting**: Set and track investment goals
- **CSV Import**: Import activities from broker statements
- **Multi-Currency Support**: Handle different currencies
- **Dark/Light Theme**: Customizable appearance

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Routing**: React Router DOM
- **State Management**: TanStack Query (React Query)
- **UI Components**: Radix UI + Tailwind CSS
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts
- **HTTP Client**: Axios
- **Build Tool**: Vite

## Quick Start

1. **Install dependencies**:
```bash
npm install
```

2. **Set up environment variables**:
```bash
cp .env.example .env
# Edit .env with your API URL
```

3. **Start development server**:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000/api/v1
VITE_APP_NAME=Wealthfolio
VITE_APP_VERSION=1.1.3
VITE_DEV_MODE=true
```

## API Integration

The frontend communicates with the Wealthfolio backend API for:

- **Authentication**: JWT-based login/logout
- **Portfolio Data**: Accounts, activities, holdings
- **Market Data**: Asset prices and historical data
- **User Settings**: Preferences and configuration

## Key Components

### Authentication
- Login/Register pages with form validation
- JWT token management with automatic refresh
- Protected routes for authenticated users

### Portfolio Management
- Dashboard with overview charts
- Account management and grouping
- Activity tracking with import capabilities
- Holdings analysis with performance metrics

### Data Import
- CSV file upload and parsing
- Field mapping for different broker formats
- Bulk activity import with validation

### Settings
- User preferences and appearance
- Account configuration
- Goal management
- Export functionality

## Project Structure

```
src/
├── api/                    # API client and types
├── components/             # Reusable UI components
├── pages/                  # Page components
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities and helpers
├── context/                # React contexts
├── commands/               # API command functions
├── adapters/               # HTTP adapter layer
└── assets/                 # Static assets
```

## Development

### Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run lint` - Run ESLint

### Code Style

- TypeScript for type safety
- ESLint + Prettier for code formatting
- Tailwind CSS for styling
- Component-based architecture

## Features Overview

### Dashboard
- Portfolio summary with total value
- Performance charts and metrics
- Recent activities feed
- Goal progress tracking

### Activities
- Transaction history with filtering
- Add/edit/delete activities
- CSV import with mapping
- Activity type categorization

### Holdings
- Current positions overview
- Asset allocation charts
- Performance by holding
- Sector/geography breakdown

### Performance
- Historical performance charts
- Gain/loss analysis
- Benchmark comparisons
- Time period filtering

### Settings
- User profile management
- Account configuration
- Goal setting and tracking
- Data export options

## Deployment

1. **Build the application**:
```bash
npm run build
```

2. **Deploy to your hosting platform**:
- Static hosting (Vercel, Netlify)
- CDN deployment
- Docker containerization

3. **Configure environment variables** for production:
```env
VITE_API_URL=https://your-api-domain.com/api/v1
```

## Migration from Desktop

This web application maintains the same UI/UX as the original Tauri desktop app with these key changes:

- **HTTP API**: Replaced Tauri commands with REST API calls
- **Authentication**: Added JWT-based user authentication
- **File Operations**: Web-compatible file upload/download
- **State Management**: Same React Query patterns
- **UI Components**: Identical component library

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is part of the Wealthfolio portfolio management application.