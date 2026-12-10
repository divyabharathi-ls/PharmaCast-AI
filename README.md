# PharmaCast AI – Pharmaceutical Sales Forecasting & Analytics Platform

PharmaCast AI is a machine learning-powered pharmaceutical sales forecasting and analytics platform designed to analyze historical pharmaceutical sales, generate future sales forecasts, and provide interactive visualizations and data-driven insights.

The platform integrates machine learning models, data preprocessing pipelines, interactive dashboards, a recommendation system, and web-based analytics interfaces to support pharmaceutical sales analysis and forecasting.

## Key Features

- **Pharmaceutical Sales Forecasting:** Forecast future pharmaceutical sales using time-series forecasting techniques.
- **Data Exploration & Preprocessing:** Perform data cleaning, transformation, exploratory data analysis, and feature preparation.
- **Model Evaluation & Optimization:** Evaluate forecasting models and perform hyperparameter tuning.
- **Interactive Forecasting Dashboard:** Visualize historical and forecasted pharmaceutical sales through interactive charts and tables.
- **Category-wise Analysis:** Filter and analyze sales across different pharmaceutical categories.
- **Recommendation System:** Generate recommendations using the integrated recommendation module.
- **Admin Website:** Web-based interface for administrative and analytical functionality.
- **Historical vs Forecast Comparison:** Compare historical sales trends with predicted values.
- **Data Management:** Store and retrieve pharmaceutical sales data through database integration.

## System Architecture

PharmaCast AI is organized into three major components:

### 1. PharmaCast Model
The machine learning component responsible for data exploration, preprocessing, analysis, forecasting, model evaluation, and hyperparameter tuning.

### 2. PharmaCast Dashboard
The main dashboard application, consisting of a frontend, backend API, and recommendation system. It provides interactive access to forecasting results and analytical insights.

### 3. Admin Website
A separate web application providing an administrative interface and additional dashboard functionality, with frontend, server, and Supabase integration.

## Project Structure

```text
PHARMACAST/
│
├── admin website/
│   ├── .bolt/
│   ├── server/
│   │   └── index.js
│   ├── src/
│   │   ├── components/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── supabase/
│   │   └── migrations/
│   ├── PharmaCast_dashboard/
│   │   ├── backend/
│   │   │   ├── controllers/
│   │   │   ├── routes/
│   │   │   ├── database.js
│   │   │   └── server.js
│   │   └── frontend/
│   │       └── src/
│   │           ├── components/
│   │           ├── types/
│   │           ├── utils/
│   │           ├── App.tsx
│   │           └── main.tsx
│   ├── package.json
│   ├── README.md
│   └── vite.config.ts
│
├── PharmaCast_dashboard/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   ├── App.tsx
│   │   │   └── main.tsx
│   │   ├── package.json
│   │   └── vite.config.ts
│   │
│   └── recommendation_system/
│       ├── recomm.js
│       ├── recomm.py
│       └── stack.js
│
└── PharmaCast_model/
    ├── dashboard/
    │   ├── assets/
    │   ├── data/
    │   ├── script.js
    │   └── style.css
    │
    ├── input/
    │   ├── cleaned_data.csv
    │   ├── named_data.csv
    │   ├── named_data_cleaned.csv
    │   ├── salesweekly.csv
    │   └── updated_named_data.csv
    │
    ├── notebooks/
    │   ├── 01_data_exploration.ipynb
    │   ├── 02_data_preprocessing.ipynb
    │   ├── 03_data_analysis.ipynb
    │   ├── 04_model_evaluation.ipynb
    │   ├── 05_data_forecasting.ipynb
    │   ├── 06_load_to_db.ipynb
    │   ├── 07_hyperparameter_tuning.ipynb
    │   └── 07_hyperparameter_tuning_analgesic.ipynb
    │
    └── output/
        ├── anti.png
        ├── hw.png
        ├── forecast_monthly.csv
        └── forecast_weekly.csv
```

*Note: This is a simplified representation of the visible project structure. Additional configuration files, components, and supporting files are omitted for readability.*

## Technology Stack

| Component | Technologies |
|---|---|
| Machine Learning | Python, Jupyter Notebook |
| Data Processing | Python, Pandas |
| Frontend | React.js, TypeScript, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL, Supabase |
| Data Visualization | Chart.js, React Chart.js |
| Recommendation System | Python, JavaScript |
| Development Tools | VS Code, Git, GitHub |

## Machine Learning Workflow

The machine learning pipeline is organized into the following stages:

1. **Data Exploration:** Understand pharmaceutical sales patterns and dataset characteristics.
2. **Data Preprocessing:** Clean, transform, and prepare the sales dataset.
3. **Data Analysis:** Perform exploratory and statistical analysis of pharmaceutical sales.
4. **Model Evaluation:** Evaluate forecasting models using appropriate performance metrics.
5. **Sales Forecasting:** Generate weekly and monthly pharmaceutical sales forecasts.
6. **Database Integration:** Load processed and forecasted data into the database.
7. **Hyperparameter Tuning:** Optimize model configurations to improve forecasting performance.

## Dashboard Functionality

The dashboard provides an interactive interface for:

- Viewing historical pharmaceutical sales.
- Exploring weekly and monthly forecasts.
- Comparing actual and predicted sales.
- Filtering results by pharmaceutical category.
- Viewing analytical charts and tabular data.
- Accessing recommendation functionality.

## Getting Started

### Prerequisites

- Python 3.x
- Node.js and npm
- PostgreSQL / Supabase account
- Git
- Jupyter Notebook

### 1. Clone the Repository

```bash
git clone https://github.com/USERNAME/PHARMACAST.git
cd PHARMACAST
```

### 2. Machine Learning Component

Navigate to the model directory:

```bash
cd PharmaCast_model
```

Install the required Python dependencies using the project's requirements file, if available.

Launch Jupyter Notebook:

```bash
jupyter notebook
```

Run the notebooks in the intended workflow order.

### 3. Dashboard Application

Navigate to the appropriate frontend or backend directory containing its respective `package.json`.

Install dependencies:

```bash
npm install
```

Configure the required environment variables and database connection before starting the application.

Start the application using the scripts defined in the corresponding `package.json`:

```bash
npm run dev
```

### 4. Database Configuration

Configure the Supabase/PostgreSQL connection using environment variables.

Ensure that the required database tables and migrations are configured before running the backend services.

**Important:** Do not commit `.env` files, API keys, database credentials, or other sensitive configuration details.

## Project Objectives

- Apply machine learning techniques to pharmaceutical sales forecasting.
- Analyze historical sales trends and patterns.
- Develop an integrated forecasting and analytics platform.
- Provide accessible visualizations of pharmaceutical sales data.
- Integrate predictive analytics with web-based applications.
- Support data-driven decision-making through forecasting and recommendations.

## Future Enhancements

- Improve forecasting accuracy through additional model experimentation.
- Expand recommendation capabilities.
- Introduce automated model retraining.
- Enhance real-time dashboard updates.
- Implement advanced analytics and reporting capabilities.

---

**PharmaCast AI**  
*Intelligent Pharmaceutical Sales Forecasting & Analytics*
