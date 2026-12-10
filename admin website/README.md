# PharmaCast AI - Pharmaceutical Sales Forecasting Platform

A full-stack web application for pharmaceutical sales forecasting and analytics, built with React.js, Node.js/Express, and PostgreSQL (Supabase).

## Features

- **Interactive Data Visualization**: Line charts showing historical and forecasted pharmaceutical sales data
- **Category Filtering**: Dynamic dropdown to filter by drug categories or view all categories combined
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Real-time Data**: Live data fetching from PostgreSQL database via REST API
- **Professional UI**: Clean, medical industry-appropriate design with Verdana font family

## Technology Stack

- **Frontend**: React.js with TypeScript, Tailwind CSS, Chart.js
- **Backend**: Node.js with Express
- **Database**: PostgreSQL (via Supabase)
- **Icons**: Lucide React
- **Charts**: Chart.js with react-chartjs-2

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Header.tsx           # Main header with branding
│   │   ├── CategoryDropdown.tsx # Drug category selector
│   │   ├── LineChart.tsx        # Chart.js line chart component
│   │   └── DataSection.tsx      # Section with chart and controls
│   ├── types/
│   │   └── index.ts            # TypeScript type definitions
│   ├── utils/
│   │   └── constants.ts        # App constants and configurations
│   ├── App.tsx                 # Main application component
│   └── main.tsx               # App entry point
├── server/
│   └── index.js               # Express server with API endpoints
├── supabase/
│   └── migrations/
│       └── create_pharmaceutical_tables.sql # Database schema
└── package.json
```

## Database Schema

### test_data table
Historical weekly pharmaceutical sales data from 2018-10-21 to 2019-10-13:
- `datum` (date): Week ending date
- Drug categories: antiinflammatory, antirheumatic, analgesics, antipyretics, psycholeptics, sedatives, bronchodilators, antihistamines

### forecast_data table
Forecasted sales data for the same period with identical structure.

## API Endpoints

- `GET /api/historical_data?category={category}` - Retrieve historical sales data
- `GET /api/forecast_weekly?category={category}` - Retrieve forecast data
- `GET /api/categories` - Get available drug categories
- `GET /api/health` - Health check endpoint

### Query Parameters
- `category`: Drug category name or 'all' for aggregated data across all categories

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Supabase account

### Installation

1. **Connect to Supabase**
   - Click the "Connect to Supabase" button in the top right of the interface
   - This will set up your Supabase connection and environment variables

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Application**
   ```bash
   # Start both frontend and backend concurrently
   npm run dev:all
   
   # Or start them separately:
   npm run dev        # Frontend (Vite dev server)
   npm run dev:server # Backend (Express server)
   ```

4. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001
   - API Health Check: http://localhost:3001/api/health

## Usage

1. **View Forecasted Data**: The top section displays forecasted pharmaceutical sales with interactive charts
2. **Analyze Historical Data**: The bottom section shows historical test data for comparison
3. **Filter by Category**: Use the dropdown in each section to filter by specific drug categories
4. **Responsive Charts**: Charts automatically adapt to different screen sizes

## Design Specifications

- **Colors**: Primary Blue (#068FFF), Black (#000000), Light Grey (#EAEAEA), Medium Grey (#B2B2B2)
- **Typography**: Verdana, Geneva, Tahoma, sans-serif
- **Branding**: "Pharma" in blue, "Cast AI" in black
- **Layout**: Clean, professional design suitable for pharmaceutical industry

## API Response Format

```json
{
  "success": true,
  "data": [
    {
      "datum": "2018-10-21",
      "value": 104970
    }
  ],
  "category": "all",
  "total_records": 52
}
```

## Contributing

The codebase follows modern React patterns with TypeScript for type safety, modular component architecture, and clean separation of concerns between frontend and backend.